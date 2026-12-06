
(function () {
  "use strict";
  if (!document.getElementById("z47-co-link-css")) {
    var st = document.createElement("style"); st.id = "z47-co-link-css";
    st.textContent = 'a.z47-co-link{color:inherit;text-decoration:none;}a.z47-co-link:hover{text-decoration:underline;}';
    (document.head || document.body).appendChild(st);
  }

  var FEED_URL = window.Z47_FEED_URL || "https://raw.githubusercontent.com/EverythingDesign/z47-index-feed/main/z47_index.json";
  var UP = "ai-color-parrotgreen", DOWN = "ai-color-red";
  var POS_COLOR = "#249200", NEG_COLOR = "#D31F03";   // exact green/red
  var FALLBACK = [{"num":1,"name":"Eternal (Zomato)","ticker":"ETERNAL","slug":"eternal","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":74.43,"price":324.0,"ccy":"INR","daily_pct":2.35,"ret_1m":-2.1,"ret_3m":5.08,"ret_6m":27.54,"ret_1y":-2.91,"ret_ytd":14.16,"since_pct":160.24,"mcap_mn":3131060.0,"mcap_cr":313106.0,"mcap_usd_mn":32896.2,"detail_url":"/z47-forty-seven/eternal","index_weight_pct":10.125477},{"num":2,"name":"Groww","ticker":"GROWW","slug":"groww","exchange":"NSE","sector":"Fintech / Financial Services","float_pct":9.71,"price":184.0,"ccy":"INR","daily_pct":1.3,"ret_1m":0.33,"ret_3m":-5.79,"ret_6m":-13.81,"ret_1y":null,"ret_ytd":18.48,"since_pct":40.11,"mcap_mn":1153090.0,"mcap_cr":115309.0,"mcap_usd_mn":12114.8,"detail_url":"/z47-forty-seven/groww","index_weight_pct":4.77275},{"num":3,"name":"Swiggy","ticker":"SWIGGY","slug":"swiggy","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":49.57,"price":186.0,"ccy":"INR","daily_pct":5.23,"ret_1m":-27.34,"ret_3m":-30.72,"ret_6m":-32.36,"ret_1y":-56.3,"ret_ytd":-52.39,"since_pct":-59.21,"mcap_mn":513280.0,"mcap_cr":51328.0,"mcap_usd_mn":5392.7,"detail_url":"/z47-forty-seven/swiggy","index_weight_pct":3.844897},{"num":4,"name":"Info Edge (Naukri)","ticker":"NAUKRI","slug":"naukri","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":58.77,"price":1197.0,"ccy":"INR","daily_pct":1.08,"ret_1m":-4.54,"ret_3m":-3.17,"ret_6m":20.71,"ret_1y":-12.29,"ret_ytd":-10.73,"since_pct":16.22,"mcap_mn":776390.0,"mcap_cr":77639.0,"mcap_usd_mn":8157.1,"detail_url":"/z47-forty-seven/naukri","index_weight_pct":5.931918},{"num":5,"name":"Lenskart","ticker":"LENSKART","slug":"lenskart","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":16.81,"price":644.0,"ccy":"INR","daily_pct":2.99,"ret_1m":-1.71,"ret_3m":16.11,"ret_6m":23.86,"ret_1y":null,"ret_ytd":46.86,"since_pct":59.76,"mcap_mn":1120550.0,"mcap_cr":112055.0,"mcap_usd_mn":11773.0,"detail_url":"/z47-forty-seven/lenskart","index_weight_pct":5.851025},{"num":6,"name":"Paytm","ticker":"PAYTM","slug":"paytm","exchange":"NSE","sector":"Fintech / Financial Services","float_pct":65.52,"price":1644.0,"ccy":"INR","daily_pct":2.0,"ret_1m":0.5,"ret_3m":25.7,"ret_6m":48.89,"ret_1y":25.86,"ret_ytd":27.27,"since_pct":154.45,"mcap_mn":1055790.0,"mcap_cr":105579.0,"mcap_usd_mn":11092.6,"detail_url":"/z47-forty-seven/paytm","index_weight_pct":10.058801},{"name":"Zetwerk","ticker":"ZETWERK","exchange":"NSE","sector":"B2B","slug":"zetwerk","detail_url":"/z47-forty-seven/zetwerk","price":141.0,"daily_pct":2.1,"mcap_cr":23923.0,"mcap_mn":239230.0,"mcap_usd_mn":2513.448203404076,"float_pct":7.79399507763997,"ret_1m":null,"ret_3m":null,"ret_6m":null,"ret_1y":null,"ret_ytd":null,"since_pct":1.99,"index_weight_pct":0.301237},{"num":8,"name":"Nykaa","ticker":"NYKAA","slug":"nykaa","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":47.63,"price":325.7,"ccy":"INR","daily_pct":2.0,"ret_1m":0.06,"ret_3m":-1.18,"ret_6m":21.6,"ret_1y":27.66,"ret_ytd":22.56,"since_pct":89.47,"mcap_mn":933346.4,"mcap_cr":93334.6,"mcap_usd_mn":9806.1,"detail_url":"/z47-forty-seven/nykaa","index_weight_pct":7.93776},{"num":9,"name":"PolicyBazaar","ticker":"POLICYBZR","slug":"policybzr","exchange":"NSE","sector":"Fintech / Financial Services","float_pct":73.43,"price":1011.5,"ccy":"INR","daily_pct":-0.34,"ret_1m":-12.14,"ret_3m":-36.11,"ret_6m":-39.95,"ret_1y":-42.18,"ret_ytd":-43.99,"since_pct":26.3,"mcap_mn":467432.6,"mcap_cr":46743.3,"mcap_usd_mn":4911.0,"detail_url":"/z47-forty-seven/policybzr","index_weight_pct":5.569676},{"num":10,"name":"Meesho","ticker":"MEESHO","slug":"meesho","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":6.22,"price":213.22,"ccy":"INR","daily_pct":-0.36,"ret_1m":-1.66,"ret_3m":17.49,"ret_6m":23.48,"ret_1y":null,"ret_ytd":17.42,"since_pct":25.36,"mcap_mn":986966.6,"mcap_cr":98696.7,"mcap_usd_mn":10369.5,"detail_url":"/z47-forty-seven/meesho","index_weight_pct":5.46698},{"num":11,"name":"MakeMyTrip","ticker":"MMYT","slug":"mmyt","exchange":"NASDAQ","sector":"Consumer / Consumer Tech","float_pct":25.74,"price":42.09,"ccy":"USD","daily_pct":-7.17,"ret_1m":-11.18,"ret_3m":-21.65,"ret_6m":-11.46,"ret_1y":-53.22,"ret_ytd":-48.6,"since_pct":-8.34,"mcap_mn":376912.8,"mcap_cr":37691.3,"mcap_usd_mn":3960.0,"detail_url":"/z47-forty-seven/mmyt","index_weight_pct":1.779938},{"num":12,"name":"Angel One","ticker":"ANGELONE","slug":"angelone","exchange":"NSE","sector":"Fintech / Financial Services","float_pct":53.55,"price":283.15,"ccy":"INR","daily_pct":1.49,"ret_1m":1.41,"ret_3m":-6.43,"ret_6m":-9.57,"ret_1y":9.88,"ret_ytd":19.84,"since_pct":-20.98,"mcap_mn":258967.5,"mcap_cr":25896.8,"mcap_usd_mn":2720.8,"detail_url":"/z47-forty-seven/angelone","index_weight_pct":2.220231},{"num":13,"name":"PhysicsWallah","ticker":"PWL","slug":"pwl","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":16.12,"price":123.31,"ccy":"INR","daily_pct":2.8,"ret_1m":-3.72,"ret_3m":-0.72,"ret_6m":11.45,"ret_1y":null,"ret_ytd":-7.03,"since_pct":-20.57,"mcap_mn":358668.4,"mcap_cr":35866.8,"mcap_usd_mn":3768.3,"detail_url":"/z47-forty-seven/pwl","index_weight_pct":1.157856},{"num":14,"name":"Delhivery","ticker":"DELHIVERY","slug":"delhivery","exchange":"NSE","sector":"B2B","float_pct":74.39,"price":374.35,"ccy":"INR","daily_pct":1.18,"ret_1m":-8.13,"ret_3m":-20.72,"ret_6m":-19.72,"ret_1y":-20.86,"ret_ytd":-6.55,"since_pct":-2.6,"mcap_mn":280583.7,"mcap_cr":28058.4,"mcap_usd_mn":2947.9,"detail_url":"/z47-forty-seven/delhivery","index_weight_pct":3.665238},{"num":15,"name":"Go Digit Insurance","ticker":"GODIGIT","slug":"godigit","exchange":"NSE","sector":"Fintech / Financial Services","float_pct":25.96,"price":267.45,"ccy":"INR","daily_pct":-0.76,"ret_1m":1.6,"ret_3m":8.87,"ret_6m":-15.12,"ret_1y":-24.26,"ret_ytd":-22.88,"since_pct":-12.6,"mcap_mn":247430.5,"mcap_cr":24743.0,"mcap_usd_mn":2599.6,"detail_url":"/z47-forty-seven/godigit","index_weight_pct":1.062024},{"num":16,"name":"Ather Energy","ticker":"ATHERENERG","slug":"atherenerg","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":49.83,"price":1407.0,"ccy":"INR","daily_pct":1.67,"ret_1m":-3.29,"ret_3m":17.05,"ret_6m":49.94,"ret_1y":91.6,"ret_ytd":90.52,"since_pct":365.43,"mcap_mn":558180.0,"mcap_cr":55818.0,"mcap_usd_mn":5864.5,"detail_url":"/z47-forty-seven/atherenerg","index_weight_pct":3.401478},{"num":17,"name":"Pine Labs","ticker":"PINELABS","slug":"pinelabs","exchange":"NSE","sector":"Fintech / Financial Services","float_pct":15.37,"price":153.43,"ccy":"INR","daily_pct":-0.93,"ret_1m":-11.32,"ret_3m":0.32,"ret_6m":-22.13,"ret_1y":null,"ret_ytd":-34.74,"since_pct":-38.85,"mcap_mn":177173.1,"mcap_cr":17717.3,"mcap_usd_mn":1861.5,"detail_url":"/z47-forty-seven/pinelabs","index_weight_pct":1.400042},{"num":18,"name":"Freshworks","ticker":"FRSH","slug":"frsh","exchange":"NASDAQ","sector":"SaaS / AI","float_pct":79.18,"price":15.49,"ccy":"USD","daily_pct":1.11,"ret_1m":23.62,"ret_3m":38.55,"ret_6m":87.76,"ret_1y":36.12,"ret_ytd":33.53,"since_pct":-29.85,"mcap_mn":384527.2,"mcap_cr":38452.7,"mcap_usd_mn":4040.0,"detail_url":"/z47-forty-seven/frsh","index_weight_pct":5.142689},{"num":19,"name":"Urban Company","ticker":"URBANCO","slug":"urbanco","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":21.81,"price":134.45,"ccy":"INR","daily_pct":1.86,"ret_1m":-16.6,"ret_3m":3.18,"ret_6m":-8.82,"ret_1y":-9.38,"ret_ytd":2.36,"since_pct":-19.41,"mcap_mn":199361.4,"mcap_cr":19936.1,"mcap_usd_mn":2094.6,"detail_url":"/z47-forty-seven/urbanco","index_weight_pct":0.778279},{"num":20,"name":"TBO Tek","ticker":"TBOTEK","slug":"tbotek","exchange":"NSE","sector":"B2B","float_pct":31.36,"price":1510.1,"ccy":"INR","daily_pct":-3.51,"ret_1m":-8.74,"ret_3m":0.1,"ret_6m":18.48,"ret_1y":-6.45,"ret_ytd":-7.0,"since_pct":7.38,"mcap_mn":161621.2,"mcap_cr":16162.1,"mcap_usd_mn":1698.1,"detail_url":"/z47-forty-seven/tbotek","index_weight_pct":0.8074},{"num":21,"name":"FirstCry","ticker":"FIRSTCRY","slug":"firstcry","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":42.29,"price":162.31,"ccy":"INR","daily_pct":-0.46,"ret_1m":-12.13,"ret_3m":-23.57,"ret_6m":-32.68,"ret_1y":-53.93,"ret_ytd":-43.46,"since_pct":-76.1,"mcap_mn":78849.3,"mcap_cr":7884.9,"mcap_usd_mn":828.4,"detail_url":"/z47-forty-seven/firstcry","index_weight_pct":0.610395},{"num":22,"name":"Aptus Value Housing","ticker":"APTUS","slug":"aptus","exchange":"NSE","sector":"Fintech / Financial Services","float_pct":70.54,"price":196.23,"ccy":"INR","daily_pct":-0.12,"ret_1m":-17.37,"ret_3m":-30.24,"ret_6m":-25.9,"ret_1y":-37.45,"ret_ytd":-30.43,"since_pct":-40.55,"mcap_mn":98277.9,"mcap_cr":9827.8,"mcap_usd_mn":1032.5,"detail_url":"/z47-forty-seven/aptus","index_weight_pct":1.107334},{"num":23,"name":"Ola Electric","ticker":"OLAELEC","slug":"olaelec","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":45.42,"price":29.61,"ccy":"INR","daily_pct":-1.89,"ret_1m":-21.79,"ret_3m":-20.21,"ret_6m":-18.23,"ret_1y":-42.71,"ret_ytd":-21.08,"since_pct":-67.53,"mcap_mn":133238.1,"mcap_cr":13323.8,"mcap_usd_mn":1399.9,"detail_url":"/z47-forty-seven/olaelec","index_weight_pct":0.936021},{"num":24,"name":"IndiaMart","ticker":"INDIAMART","slug":"indiamart","exchange":"NSE","sector":"B2B","float_pct":50.77,"price":1563.5,"ccy":"INR","daily_pct":-0.59,"ret_1m":-4.49,"ret_3m":-10.3,"ret_6m":-26.62,"ret_1y":-36.32,"ret_ytd":-28.74,"since_pct":-42.63,"mcap_mn":94026.1,"mcap_cr":9402.6,"mcap_usd_mn":987.9,"detail_url":"/z47-forty-seven/indiamart","index_weight_pct":0.652878},{"num":25,"name":"Five-Star Business Finance","ticker":"FIVESTAR","slug":"fivestar","exchange":"NSE","sector":"Fintech / Financial Services","float_pct":65.56,"price":416.15,"ccy":"INR","daily_pct":-7.19,"ret_1m":-19.72,"ret_3m":-25.86,"ret_6m":-16.46,"ret_1y":-21.27,"ret_ytd":-22.12,"since_pct":-43.36,"mcap_mn":122846.9,"mcap_cr":12284.7,"mcap_usd_mn":1290.7,"detail_url":"/z47-forty-seven/fivestar","index_weight_pct":1.376793},{"num":26,"name":"CarTrade","ticker":"CARTRADE","slug":"cartrade","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":87.96,"price":2765.2,"ccy":"INR","daily_pct":-1.95,"ret_1m":-3.99,"ret_3m":-6.67,"ret_6m":68.05,"ret_1y":3.74,"ret_ytd":-2.27,"since_pct":282.99,"mcap_mn":134429.9,"mcap_cr":13443.0,"mcap_usd_mn":1412.4,"detail_url":"/z47-forty-seven/cartrade","index_weight_pct":1.868019},{"num":27,"name":"Affle (Affle 3i)","ticker":"AFFLE","slug":"affle","exchange":"NSE","sector":"SaaS / AI","float_pct":43.69,"price":1310.2,"ccy":"INR","daily_pct":-1.21,"ret_1m":-15.38,"ret_3m":-19.71,"ret_6m":-8.58,"ret_1y":-31.75,"ret_ytd":-26.45,"since_pct":-0.75,"mcap_mn":188238.5,"mcap_cr":18823.9,"mcap_usd_mn":1977.7,"detail_url":"/z47-forty-seven/affle","index_weight_pct":1.290045},{"num":28,"name":"BlackBuck","ticker":"BLACKBUCK","slug":"blackbuck","exchange":"NSE","sector":"B2B","float_pct":57.32,"price":536.0,"ccy":"INR","daily_pct":-1.26,"ret_1m":-10.84,"ret_3m":-1.34,"ret_6m":-2.74,"ret_1y":-19.74,"ret_ytd":-20.54,"since_pct":106.11,"mcap_mn":97700.0,"mcap_cr":9770.0,"mcap_usd_mn":1026.5,"detail_url":"/z47-forty-seven/blackbuck","index_weight_pct":0.921386},{"num":29,"name":"Nazara Technologies","ticker":"NAZARA","slug":"nazara","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":61.16,"price":405.3,"ccy":"INR","daily_pct":0.35,"ret_1m":6.76,"ret_3m":33.32,"ret_6m":52.56,"ret_1y":53.26,"ret_ytd":44.75,"since_pct":89.16,"mcap_mn":165596.6,"mcap_cr":16559.7,"mcap_usd_mn":1739.8,"detail_url":"/z47-forty-seven/nazara","index_weight_pct":1.509353},{"num":30,"name":"MedPlus Health","ticker":"MEDPLUS","slug":"medplus","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":59.66,"price":607.0,"ccy":"INR","daily_pct":2.27,"ret_1m":-7.04,"ret_3m":-13.37,"ret_6m":-31.07,"ret_1y":-19.94,"ret_ytd":-25.12,"since_pct":-18.04,"mcap_mn":72950.0,"mcap_cr":7295.0,"mcap_usd_mn":766.4,"detail_url":"/z47-forty-seven/medplus","index_weight_pct":0.677069},{"num":31,"name":"Ixigo","ticker":"IXIGO","slug":"ixigo","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":48.82,"price":144.0,"ccy":"INR","daily_pct":-1.91,"ret_1m":-7.14,"ret_3m":-24.97,"ret_6m":-15.26,"ret_1y":-54.94,"ret_ytd":-40.21,"since_pct":-13.11,"mcap_mn":63390.0,"mcap_cr":6339.0,"mcap_usd_mn":666.0,"detail_url":"/z47-forty-seven/ixigo","index_weight_pct":0.46172},{"num":32,"name":"Honasa (Mamaearth)","ticker":"HONASA","slug":"honasa","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":41.66,"price":445.0,"ccy":"INR","daily_pct":3.06,"ret_1m":-4.52,"ret_3m":-1.57,"ret_6m":28.56,"ret_1y":64.36,"ret_ytd":56.91,"since_pct":4.25,"mcap_mn":144950.0,"mcap_cr":14495.0,"mcap_usd_mn":1522.9,"detail_url":"/z47-forty-seven/honasa","index_weight_pct":1.049194},{"num":33,"name":"Amagi Media Labs","ticker":"AMAGI","slug":"amagi","exchange":"NSE","sector":"SaaS / AI","float_pct":20.99,"price":528.0,"ccy":"INR","daily_pct":-2.83,"ret_1m":-5.71,"ret_3m":-15.21,"ret_6m":27.09,"ret_1y":null,"ret_ytd":null,"since_pct":51.62,"mcap_mn":116310.0,"mcap_cr":11631.0,"mcap_usd_mn":1222.0,"detail_url":"/z47-forty-seven/amagi","index_weight_pct":0.384606},{"num":34,"name":"Moneyview","ticker":"MONEYVIEW","slug":"moneyview","exchange":"NSE","sector":"Fintech / Financial Services","float_pct":8.1,"price":51.2,"ccy":"INR","daily_pct":-1.37,"ret_1m":null,"ret_3m":null,"ret_6m":null,"ret_1y":null,"ret_ytd":null,"since_pct":-4.97,"mcap_mn":90120.0,"mcap_cr":9012.0,"mcap_usd_mn":946.8,"detail_url":"/z47-forty-seven/moneyview","index_weight_pct":0.11712},{"num":35,"name":"RateGain","ticker":"RATEGAIN","slug":"rategain","exchange":"NSE","sector":"SaaS / AI","float_pct":51.41,"price":785.0,"ccy":"INR","daily_pct":2.61,"ret_1m":-5.27,"ret_3m":-13.57,"ret_6m":35.1,"ret_1y":20.96,"ret_ytd":11.82,"since_pct":9.88,"mcap_mn":93040.0,"mcap_cr":9304.0,"mcap_usd_mn":977.5,"detail_url":"/z47-forty-seven/rategain","index_weight_pct":0.747357},{"num":36,"name":"MapmyIndia","ticker":"MAPMYINDIA","slug":"mapmyindia","exchange":"NSE","sector":"SaaS / AI","float_pct":31.56,"price":819.0,"ccy":"INR","daily_pct":-0.19,"ret_1m":-5.44,"ret_3m":-27.91,"ret_6m":-11.85,"ret_1y":-54.63,"ret_ytd":-52.68,"since_pct":-57.54,"mcap_mn":44910.0,"mcap_cr":4491.0,"mcap_usd_mn":471.8,"detail_url":"/z47-forty-seven/mapmyindia","index_weight_pct":0.222249},{"num":37,"name":"BlueStone","ticker":"BLUESTONE","slug":"bluestone","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":36.14,"price":744.2,"ccy":"INR","daily_pct":0.5,"ret_1m":-5.34,"ret_3m":-1.72,"ret_6m":45.49,"ret_1y":0.81,"ret_ytd":56.13,"since_pct":36.3,"mcap_mn":113768.5,"mcap_cr":11376.9,"mcap_usd_mn":1195.3,"detail_url":"/z47-forty-seven/bluestone","index_weight_pct":1.005031},{"num":38,"name":"Shadowfax","ticker":"SHADOWFAX","slug":"shadowfax","exchange":"NSE","sector":"B2B","float_pct":20.86,"price":280.05,"ccy":"INR","daily_pct":2.21,"ret_1m":2.19,"ret_3m":34.95,"ret_6m":68.66,"ret_1y":null,"ret_ytd":null,"since_pct":154.64,"mcap_mn":163852.9,"mcap_cr":16385.3,"mcap_usd_mn":1721.5,"detail_url":"/z47-forty-seven/shadowfax","index_weight_pct":0.315123},{"num":39,"name":"Wakefit","ticker":"WAKEFIT","slug":"wakefit","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":20.01,"price":134.0,"ccy":"INR","daily_pct":0.98,"ret_1m":-3.3,"ret_3m":6.2,"ret_6m":-5.98,"ret_1y":null,"ret_ytd":-27.97,"since_pct":-30.31,"mcap_mn":44360.0,"mcap_cr":4436.0,"mcap_usd_mn":466.1,"detail_url":"/z47-forty-seven/wakefit","index_weight_pct":0.239224},{"num":40,"name":"Aye Finance","ticker":"AYE","slug":"aye","exchange":"NSE","sector":"Fintech / Financial Services","float_pct":30.02,"price":130.75,"ccy":"INR","daily_pct":-1.25,"ret_1m":-19.53,"ret_3m":-19.75,"ret_6m":-6.31,"ret_1y":null,"ret_ytd":null,"since_pct":1.43,"mcap_mn":32034.7,"mcap_cr":3203.5,"mcap_usd_mn":336.6,"detail_url":"/z47-forty-seven/aye","index_weight_pct":0.153825},{"num":41,"name":"E2E Networks","ticker":"E2E","slug":"e2e","exchange":"NSE","sector":"SaaS / AI","float_pct":41.93,"price":537.75,"ccy":"INR","daily_pct":-5.0,"ret_1m":-14.08,"ret_3m":4.34,"ret_6m":83.01,"ret_1y":69.33,"ret_ytd":168.98,"since_pct":678.5,"mcap_mn":110485.0,"mcap_cr":11048.5,"mcap_usd_mn":1160.8,"detail_url":"/z47-forty-seven/e2e","index_weight_pct":0.065634},{"num":42,"name":"Capillary Technologies","ticker":"CAPILLARY","slug":"capillary","exchange":"NSE","sector":"SaaS / AI","float_pct":18.77,"price":562.75,"ccy":"INR","daily_pct":-1.52,"ret_1m":-2.36,"ret_3m":10.04,"ret_6m":0.37,"ret_1y":null,"ret_ytd":-16.88,"since_pct":-7.21,"mcap_mn":44788.6,"mcap_cr":4478.9,"mcap_usd_mn":470.6,"detail_url":"/z47-forty-seven/capillary","index_weight_pct":0.210005},{"num":43,"name":"Rentomojo","ticker":"RENTOMOJO","slug":"rentomojo","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":11.18,"price":526.95,"ccy":"INR","daily_pct":-1.11,"ret_1m":7.25,"ret_3m":null,"ret_6m":null,"ret_1y":null,"ret_ytd":null,"since_pct":-1.37,"mcap_mn":54863.8,"mcap_cr":5486.4,"mcap_usd_mn":576.4,"detail_url":"/z47-forty-seven/rentomojo","index_weight_pct":0.098486},{"num":44,"name":"Kissht (OnEMI Technology)","ticker":"KISSHT","slug":"kissht","exchange":"NSE","sector":"Fintech / Financial Services","float_pct":28.31,"price":305.0,"ccy":"INR","daily_pct":-1.45,"ret_1m":-11.57,"ret_3m":-11.03,"ret_6m":null,"ret_1y":null,"ret_ytd":null,"since_pct":46.19,"mcap_mn":54300.0,"mcap_cr":5430.0,"mcap_usd_mn":570.5,"detail_url":"/z47-forty-seven/kissht","index_weight_pct":0.23278},{"num":45,"name":"Fractal Analytics","ticker":"FRACTAL","slug":"fractal","exchange":"NSE","sector":"SaaS / AI","float_pct":20.25,"price":744.65,"ccy":"INR","daily_pct":2.23,"ret_1m":0.34,"ret_3m":-5.99,"ret_6m":-20.57,"ret_1y":null,"ret_ytd":null,"since_pct":-12.1,"mcap_mn":128053.8,"mcap_cr":12805.4,"mcap_usd_mn":1345.4,"detail_url":"/z47-forty-seven/fractal","index_weight_pct":0.415549},{"num":46,"name":"Shiprocket","ticker":"SHIPROCKET","slug":"shiprocket","exchange":"NSE","sector":"B2B","float_pct":94.78,"price":120.68,"ccy":"INR","daily_pct":1.55,"ret_1m":-0.18,"ret_3m":null,"ret_6m":null,"ret_1y":null,"ret_ytd":null,"since_pct":-15.87,"mcap_mn":87804.1,"mcap_cr":8780.4,"mcap_usd_mn":922.5,"detail_url":"/z47-forty-seven/shiprocket","index_weight_pct":1.33585},{"num":47,"name":"Milky Mist","ticker":"MILKYMIST","slug":"milkymist","exchange":"NSE","sector":"Consumer / Consumer Tech","float_pct":20.49,"price":285.0,"ccy":"INR","daily_pct":5.0,"ret_1m":-9.56,"ret_3m":null,"ret_6m":null,"ret_1y":null,"ret_ytd":null,"since_pct":57.02,"mcap_mn":219060.0,"mcap_cr":21906.0,"mcap_usd_mn":2301.5,"detail_url":"/z47-forty-seven/milkymist","index_weight_pct":0.721255}];
  function $all(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function byKey(k)   { return $all('[data-z47="' + k + '"]'); }
  function fmtNum(n, d) { return Number(n).toLocaleString("en-IN", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function fmtPct(n)  { if (n == null || !isFinite(n)) return "N/A"; return (n >= 0 ? "+" : "") + Number(n).toFixed(1) + "%"; }
  function sign(n)    { return n >= 0 ? UP : DOWN; }
  function colorFor(n){ return (typeof n === "number" && isFinite(n)) ? (n >= 0 ? POS_COLOR : NEG_COLOR) : ""; }
  function fromFeed(d) {
    return (d.constituents || []).slice()
      .map(function (c) {
        return {
          name:c.name, ticker:c.ticker, sector:c.sector, price:c.price, ccy:c.ccy,
          daily_pct:c.daily_pct, ret_1m:c.ret_1m, mcap_mn:c.mcap_mn,
          mcap_cr:c.mcap_cr, mcap_usd_mn:c.mcap_usd_mn,
          slug:c.slug, detail_url:c.detail_url || ("/z47-forty-seven/" + (c.slug || (c.ticker || "").toLowerCase()))
        };
      })
      .sort(function (a, b) { return (b.mcap_mn || 0) - (a.mcap_mn || 0); });
  }
  function setNameLink(el, c) {
    el.textContent = "";
    var a = document.createElement("a");
    a.href = c.detail_url;
    a.textContent = c.name;
    a.className = "z47-co-link";
    a.style.color = "inherit";
    a.title = "Company page";
    el.appendChild(a);
  }
  function rowTemplate(grid) {
    // CRITICAL: only clone ONE row. Cloning all painted rows → N×47 explosion.
    var cells = $all(":scope > *", grid);
    if (!cells.length) return [];
    var seen = {};
    var rowLen = cells.length;
    for (var i = 0; i < cells.length; i++) {
      var t = cells[i].querySelector("[data-z47-cell]");
      if (!t && cells[i].getAttribute && cells[i].getAttribute("data-z47-cell")) t = cells[i];
      var k = t ? t.getAttribute("data-z47-cell") : null;
      if (!k) continue;
      if (seen[k]) { rowLen = i; break; }
      seen[k] = true;
    }
    if (rowLen === cells.length && Object.keys(seen).length) rowLen = Object.keys(seen).length;
    return cells.slice(0, rowLen).map(function (n) { return n.cloneNode(true); });
  }
  function searchKey(value) { return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function mountSearch(grid, rows) {
    var section = grid.closest('.constituent-live-prices');
    var header = section && section.querySelector('.index-header-wrap');
    if (!header || section.querySelector('.z47-company-search')) return;
    if (!document.getElementById('z47-search-css')) {
      var style = document.createElement('style');
      style.id = 'z47-search-css';
      style.textContent = '.z47-search-tools{box-sizing:border-box;width:100%;padding:20px 24px 16px;display:flex;justify-content:flex-end}.z47-search-group{width:280px;max-width:100%;min-width:0}.z47-company-search{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:0 14px;background:#eee;border-radius:5px;box-sizing:border-box;margin:0}.z47-company-search:focus-within{box-shadow:inset 0 0 0 1px #888}.z47-company-search svg{width:16px;height:16px;flex-shrink:0;color:#555}.z47-company-search input{width:100%;min-width:0;border:0;outline:none!important;box-shadow:none!important;background:transparent;color:#222;font:inherit;font-size:16px;padding:11px 0;margin:0;line-height:22px}.z47-company-search input::placeholder{color:#555;opacity:1}.z47-search-hidden{display:none!important}.z47-search-status{font-size:14px;line-height:1.5;color:#666;margin:6px 0 0}.z47-search-status:empty{display:none}@media(max-width:767px){.z47-search-tools{padding:16px 0}.z47-search-group{width:100%}}';
      document.head.appendChild(style);
    }
    var tools = document.createElement('div');
    tools.className = 'z47-search-tools';
    var group = document.createElement('div');
    group.className = 'z47-search-group';
    tools.appendChild(group);
    header.insertAdjacentElement('afterend', tools);
    var label = document.createElement('label');
    label.className = 'z47-company-search';
    label.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="m16 16 5 5"></path></svg>';
    var input = document.createElement('input');
    input.type = 'search';
    input.placeholder = 'Search companies';
    input.setAttribute('aria-label', 'Search companies by name or ticker');
    input.autocomplete = 'off';
    label.appendChild(input);
    group.appendChild(label);
    var status = document.createElement('p');
    status.className = 'z47-search-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    group.appendChild(status);
    function filter() {
      var query = searchKey(input.value);
      var count = 0;
      rows.forEach(function (row) {
        var match = !query || row.key.indexOf(query) !== -1;
        if (match) count++;
        row.cells.forEach(function (cell) { cell.classList.toggle('z47-search-hidden', !match); });
      });
      status.textContent = !query ? '' : count ? count + ' out of ' + rows.length + ' companies' : 'No companies found. Try another name or ticker.';
    }
    input.addEventListener('input', filter);
    input.addEventListener('search', filter);
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { input.value = ''; filter(); }
      if (event.key === 'Enter') event.preventDefault();
    });
  }
  function paint(ROWS) {
    byKey("constituents-body").forEach(function (grid) {
      var tpl = rowTemplate(grid);
      if (!tpl.length) return;
      // Do not touch grid-template-columns — leave Webflow layout alone.
      grid.innerHTML = "";
      var searchableRows = [];
      ROWS.forEach(function (c) {
        var row = { key: searchKey(c.name) + ' ' + searchKey(c.ticker) + ' ' + searchKey(c.slug), cells: [] };
        tpl.forEach(function (ct) {
          var cell = ct.cloneNode(true);
          var t = cell.querySelector("[data-z47-cell]");
          if (!t && cell.getAttribute && cell.getAttribute("data-z47-cell")) t = cell;
          if (t) {
            var k = t.getAttribute("data-z47-cell");
            if      (k === "name")   setNameLink(t, c);
            else if (k === "sector") t.textContent = c.sector;
            else if (k === "price")  t.textContent = (c.ccy === "USD" ? "$" : "\u20B9") + fmtNum(c.price, 1);
            else if (k === "day")  { t.classList.remove(UP, DOWN);
                                     if (c.daily_pct == null) { t.textContent = "\u2014"; t.style.color = "#9a9a9a"; }
                                     else { t.textContent = fmtPct(c.daily_pct); t.classList.add(sign(c.daily_pct)); t.style.color = colorFor(c.daily_pct); } }
            else if (k === "ret1m"){ t.textContent = fmtPct(c.ret_1m); t.classList.remove(UP, DOWN); if (c.ret_1m != null && isFinite(c.ret_1m)) t.classList.add(sign(c.ret_1m)); t.style.color = colorFor(c.ret_1m); }
            else if (k === "mcap_usd_mn" || k === "mcap_usd") {
              t.textContent = (c.mcap_usd_mn != null && isFinite(c.mcap_usd_mn))
                ? "$" + fmtNum(c.mcap_usd_mn, 0)
                : "\u2014";
            }
            else if (k === "mcap_cr") {
              t.textContent = (c.mcap_cr != null && isFinite(c.mcap_cr))
                ? "\u20B9" + fmtNum(c.mcap_cr, 0)
                : (c.mcap_mn != null ? "\u20B9" + fmtNum(c.mcap_mn / 10, 0) : "\u2014");
            }
            else if (k === "mcap" || k === "mcap_mn" || k === "mcap_dual") {
              // Dual-column pages use header "mkt cap (₹ Cr)" on this cell — prefer ₹ Cr.
              if (c.mcap_cr != null && isFinite(c.mcap_cr)) t.textContent = "\u20B9" + fmtNum(c.mcap_cr, 0);
              else if (c.mcap_mn != null) t.textContent = "\u20B9" + fmtNum(c.mcap_mn, 0);
              else t.textContent = "\u2014";
            }
          }
          grid.appendChild(cell);
          row.cells.push(cell);
        });
        searchableRows.push(row);
      });
      mountSearch(grid, searchableRows);
    });
  }
  function start() {
    fetch(FEED_URL).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { paint(fromFeed(d)); })
      .catch(function () { paint(FALLBACK); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
