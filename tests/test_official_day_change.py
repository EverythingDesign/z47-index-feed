"""Day % is measured against NSE's official previous close, not the previous day's last trade."""
import sys
import tempfile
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


class KeptClosesTests(unittest.TestCase):
    # POLICYBZR, 10 Dec 2026 morning: Yahoo's history went 8 Dec → today with no 9 Dec, and
    # fast_info.previous_close was 1222.60 against NSE's official 1230.00.
    QUOTES = {"POLICYBZR.NS": dict(last_price=1223.90, previous_close=1222.60, market_cap=None)}
    KEPT = {"POLICYBZR.NS": {"2026-12-08": 1198.60, "2026-12-09": 1230.00}}

    def fetch(self, rows, quotes=None):
        history = {"POLICYBZR.NS": rows, "MMYT": [("2026-12-09", 52.47)]}
        quotes = dict(quotes or self.QUOTES, MMYT=dict(last_price=52.5, previous_close=52.47, market_cap=None))
        with mock.patch.object(feed, "_yf", fake_yf(history, quotes)), \
             mock.patch.object(feed, "fetch_chart", side_effect=RuntimeError("HTTP 429")):
            return feed.fetch_all_yf(["POLICYBZR.NS", "MMYT"], 0, 0, "2026-12-10", self.KEPT)["POLICYBZR.NS"]

    def test_a_session_yahoo_left_out_comes_from_the_kept_closes(self):
        meta, series = self.fetch([("2026-12-08", 1198.60)])
        self.assertEqual(series, [("2026-12-08", 1198.60), ("2026-12-09", 1230.00), ("2026-12-10", 1223.90)])
        self.assertEqual(meta["_prev"], 1230.00)

    def test_yahoo_bars_win_over_kept_closes(self):
        meta, _ = self.fetch([("2026-12-08", 1198.60), ("2026-12-09", 1231.00)])
        self.assertEqual(meta["_prev"], 1231.00)

    def test_no_history_but_a_live_price_uses_the_kept_closes(self):
        # ZETWERK, 10 Dec 2026 09:30 IST: no history from Yahoo, so the run stopped.
        meta, series = self.fetch([])
        self.assertEqual(series, [("2026-12-08", 1198.60), ("2026-12-09", 1230.00), ("2026-12-10", 1223.90)])
        self.assertEqual(meta["_prev"], 1230.00)

    def test_no_history_and_no_price_stays_unpriced(self):
        meta, series = self.fetch([], {"POLICYBZR.NS": dict(last_price=None, previous_close=None, market_cap=None)})
        self.assertEqual(series, [])
        self.assertIsNone(meta["regularMarketPrice"])


class UpdatedClosesTests(unittest.TestCase):
    FETCHED = {
        "OLAELEC.NS": ({}, [("2026-12-08", 31.40), ("2026-12-09", 33.97)]),
        "MMYT": ({}, [("2026-12-08", 52.35), ("2026-12-09", 52.47)]),
    }
    KEPT = {"OLAELEC.NS": {"2026-12-04": 30.10, "2026-12-08": 31.38}}

    def test_keeps_earlier_closes_and_yahoo_wins(self):
        out = feed.updated_closes(self.KEPT, self.FETCHED, "2026-12-09", session_closed=False)
        self.assertEqual(out, {"OLAELEC.NS": {"2026-12-04": 30.10, "2026-12-08": 31.40}, "MMYT": {"2026-12-08": 52.35}})

    def test_after_the_close_keeps_todays_nse_close(self):
        out = feed.updated_closes(self.KEPT, self.FETCHED, "2026-12-09", session_closed=True)
        self.assertEqual(out["OLAELEC.NS"]["2026-12-09"], 33.97)
        self.assertNotIn("2026-12-09", out["MMYT"])

    def test_save_and_load(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "closes.json"
            feed.save_closes(path, self.KEPT)
            self.assertEqual(feed.load_closes(path), self.KEPT)
        self.assertEqual(feed.load_closes(Path(tmp) / "closes.json"), {})


if __name__ == "__main__":
    unittest.main()
