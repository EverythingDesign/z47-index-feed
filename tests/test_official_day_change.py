"""Day % is measured against NSE's official previous close, not the previous day's last trade."""
import sys
import unittest
from datetime import datetime
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import build_z47_json as feed


class Closes:
    def __init__(self, rows):
        self.rows = [(datetime.fromisoformat(d), v) for d, v in rows]

    def items(self):
        return self.rows


def fake_yf(history, quotes):
    """history: {sym: [(iso, close)]}; quotes: {sym: fast_info fields}."""
    df = {sym: {"Close": Closes(rows)} for sym, rows in history.items()}
    return SimpleNamespace(
        download=lambda *a, **k: df,
        Ticker=lambda sym: SimpleNamespace(fast_info=SimpleNamespace(**quotes[sym])),
    )


class PrevSessionTests(unittest.TestCase):
    def test_skips_weekends_and_nse_holidays(self):
        self.assertEqual(feed.prev_nse_session("2026-12-09"), "2026-12-08")
        self.assertEqual(feed.prev_nse_session("2026-12-07"), "2026-12-04")  # Monday → Friday
        self.assertEqual(feed.prev_nse_session("2026-11-11"), "2026-11-09")  # 10 Nov holiday
        self.assertEqual(feed.prev_nse_session("2026-11-25"), "2026-11-23")  # 24 Nov holiday


class OfficialPrevCloseTests(unittest.TestCase):
    # OLAELEC 8–9 Dec 2026 (NSE bhavcopy): close 31.40 then 33.97, so +8.18%.
    # yfinance fast_info.previous_close gave 31.27, the last hourly bar of 8 Dec.
    HISTORY = {
        "OLAELEC.NS": [("2026-12-07", 32.27), ("2026-12-08", 31.40), ("2026-12-09", 33.97)],
        "MMYT": [("2026-12-07", 52.0), ("2026-12-08", 52.35)],
    }
    QUOTES = {
        "OLAELEC.NS": dict(last_price=33.97, previous_close=31.27, market_cap=None),
        "MMYT": dict(last_price=52.47, previous_close=52.10, market_cap=None),
    }

    def fetch(self, history=None, asof="2026-12-09"):
        with mock.patch.object(feed, "_yf", fake_yf(history or self.HISTORY, self.QUOTES)):
            return feed.fetch_all_yf(["OLAELEC.NS", "MMYT"], 0, 0, asof)

    def test_nse_uses_the_official_close_of_the_previous_session(self):
        meta, series = self.fetch()["OLAELEC.NS"]
        self.assertEqual(meta["_prev"], 31.40)
        self.assertEqual(series[-1], ("2026-12-09", 33.97))
        self.assertAlmostEqual((meta["regularMarketPrice"] / meta["_prev"] - 1) * 100, 8.18, places=2)

    def test_falls_back_to_fast_info_when_history_lacks_the_previous_session(self):
        history = dict(self.HISTORY, **{"OLAELEC.NS": [("2026-12-07", 32.27)]})
        meta, _ = self.fetch(history)["OLAELEC.NS"]
        self.assertEqual(meta["_prev"], 31.27)

    def test_empty_history_is_fetched_again_from_the_chart_endpoint(self):
        # ZETWERK, 9 Dec 2026: Yahoo gave a live price but no daily history.
        history = {"OLAELEC.NS": [], "MMYT": self.HISTORY["MMYT"]}
        chart = ({}, [("2026-12-08", 31.40), ("2026-12-09", 33.97)])
        with mock.patch.object(feed, "fetch_chart", return_value=chart) as refetch:
            meta, series = self.fetch(history)["OLAELEC.NS"]
        refetch.assert_called_once_with("OLAELEC.NS", 0, 0)
        self.assertEqual(series, [("2026-12-08", 31.40), ("2026-12-09", 33.97)])
        self.assertEqual(meta["_prev"], 31.40)

    def test_us_names_keep_fast_info(self):
        meta, _ = self.fetch()["MMYT"]
        self.assertEqual(meta["_prev"], 52.10)


if __name__ == "__main__":
    unittest.main()
