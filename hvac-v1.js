/* HVACMON web interface 26.1204S4B2; firmware API v1 / vH1204S4. */
/* This is a classic script: inline event handlers in the original UI use global functions. */
const hvacRoot = document.getElementById('hvac-app');
const hvacBoot = document.getElementById('hvac-boot');
const hvacStyle = document.createElement('style');
hvacStyle.textContent = "\n  * { font-family: sans-serif; white-space: nowrap; font-family: monospace; text-align: center; }\n  div { display: inline-block; } \n  button { border-radius: 2px; background-color: #FFFFFF; border: 1px solid #EAECEE; }\n  #zoneTable td { border: 2px solid white; white-space: nowrap; background-color: #EAECEE; \n    font-family: monospace; font-size: 100%; color: #566573; padding: 8px; }\n";
document.head.appendChild(hvacStyle);
hvacRoot.innerHTML = "<div id=\"loadingDiv\" style=\"text-align: left; width: 100%; display: block;\">LOADING...</div>\n\n<table id=\"mainTable\" style=\"display: none; border-collapse: collapse; width: 400px;\">\n  <tr>\n    <!--<tr><td style='width: 500px;'></td></tr> -->\n    <td style=\"border: 0px; white-space: nowrap; text-align: left; background-color: #EAECEE\">\n      <div id=\"titleID\" style=\"font-family: monospace; font-size: 100%;\"></div>\n    </td>\n    <td style=\"border: 0px; white-space: nowrap; text-align: right; background-color: #EAECEE\">\n      <div id=\"fMemT\" style=\"font-family: monospace; font-size: 75%; font-style: italic;\"></div>\n    </td>\n  </tr>\n  <tr><td colspan=2 style=\"border: 0px; line-height: 5px;\">&nbsp;</td></tr>\n  <tr>\n    <td colspan=2 align='center'>\n      <table style=\"border-collapse: collapse; width:400px\">\n      <tr>\n        <td style=\"border: 0px;\">\n          <div style=\"font-family: monospace; font-size: 75%;\">pressure &quot;</div><br>\n          <div id=\"chartTSPdiv\"></div><br>\n          <div style=\"font-family: monospace; font-size: 75%;\">total<br>static</div></td>\n        <td id=\"hvacTD1\" style=\"border: 0px;\">\n          <div style=\"font-family: monospace; font-size: 75%;\">return &deg;F</div><br>\n          <div id=\"chartRTdiv\"></div><br>\n          <div id=\"RHdiv\" style=\"font-family: monospace; font-size: 60%;\"></div></td>\n        <td id=\"hvacTD2\" style=\"border: 0px; white-space: nowrap; background-color: white;\">\n          <div id=\"callText\" style=\"font-family: monospace; font-size: 100%;\"></div></td>\n        <td id=\"hvacTD3\" style=\"border: 0px;\">\n          <div style=\"font-family: monospace; font-size: 75%\">supply &deg;F</div><br>\n          <div id=\"chartSTdiv\"></div><br>\n          <div id=\"SHdiv\" style=\"font-family: monospace; font-size: 60%;\"></div></td>\n\n        <td style=\"border: 0px;\">\n          <table id=\"zoneTable\" style=\"border-spacing: 1px; font-size: 75%; display: none;\">\n            <tr><td id=\"zone4\">Z4</td></tr>\n            <tr><td id=\"zone3\">Z3</td></tr>\n            <tr><td id=\"zone2\">Z2</td></tr>\n            <tr><td id=\"zone1\">Z1</td></tr>\n          </table>\n        </td>\n\n        <td style=\"border: 0px;\">\n          <div style=\"font-family: monospace; font-size: 75%;\">ambient &deg;F</div><br>\n          <div id=\"chartATdiv\"></div><br>\n          <div id=\"AHdiv\" style=\"font-family: monospace; font-size: 60%;\"></div></td>\n      </tr>\n       <tr><td colspan=2 style=\"border: 0px; line-height: 5px;\">&nbsp;</td></tr>\n      </table>\n    </td>\n  </tr>\n\n  <tr>\n    <td colspan=2 style=\"border: 0px;\">\n      <table id=\"refreshTable\" style=\"border-collapse: collapse; width: 400px;\">\n        <tr>\n          <td style=\"text-align: left; border: 0px; background-color: #EAECEE\">\n            <div id=\"goLive\"></div>\n          </td>\n          <td style=\"text-align: right; border: 0px; background-color: #EAECEE\">\n            <div id=\"refrText\" style=\"font-family: monospace; font-size: 75%; font-style: italic;\"></div>\n            <div id=\"goRefresh\"></div>\n            <button onClick=\"_showStatus();\" type=\"button\">STATUS</button>\n            <button onClick=\"window.open(URL + 'CONFIG', 'hvacconfig');\" type=\"button\">CONFIG</button>\n          </td>\n        </tr>\n      </table>\n    </td>\n  </tr>\n\n  <tr>\n    <td colspan=2 style=\"line-height: 3px; overflow: hidden;\">&nbsp;</td>\n  </tr>\n  <tr>\n    <td style=\"text-align: left; border: 0px;\">\n      <button onClick=\"show1hour()\" type=\"button\" id='but1h'>1 hr</button>\n      <button onClick=\"show3hours()\" type=\"button\" id='but3h'>3 hrs</button>\n      <button onClick=\"show6hours()\" type=\"button\" id='but6h'>6 hrs</button>\n      <button onClick=\"showToday()\" type=\"button\" id='butToday'>today</button>\n    </td>\n    <td style=\"text-align: right; border: 0px;\">\n      <input type=date id='givenDate' onChange='givenDateChart();'>\n      <button onClick=\"showAll()\" type=\"button\" id='butAll'>all</button>\n    </td>\n  </tr>\n  <tr>\n    <td colspan=2>\n      <div id=\"chart_div\" style=\"width: 100%; max-width: 800px; height: 500px;\"></div>\n    </td>\n  <tr>\n    <td id=\"dataInfo\" style='text-align: left; border: 0px; font-size: 75%; font-family: monospace; white-space: pre;>'>LOADING...</td>\n    <td style='text-align: right; border: 0px;'>\n      <button onClick=\"showGrid()\" type=\"button\">grid</button>\n      <button onClick=\"showLogArr()\" type=\"button\">data</button>\n    </td>\n  </tr>\n</table>\n\n\n";
hvacRoot.style.display = 'block';
function hvacBootFailure(message) {
  hvacBoot.hidden = false;
  document.getElementById('hvac-message').textContent = message;
  hvacRoot.style.display = 'none';
}


  const version = "26.1204S4B2";
  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);


  
  const W1 = 0b0001; const W2 = 0b0010; const W21 = 0b0011; const Y = 0b0100; 
  const tspStatOK = 0x0044, shtStatOK = 0x8010;


  const nowDate = new Date();
  var unixTimeOffset = 0; //nowDate.getTime() - (nowDate.getHours()*60*60 - nowDate.getMinutes()*60 - nowDate.getSeconds())*1000 - sodUnixTime;
  var endSecs = 0, startSecs = 0; //nowUnixTime - 3 * (60*60*1000); // default start 3 hours back, JS uses mS
  var currBut = 'but3h', prevBut = 'butAll';
  var givenDate = "", YYMMDD = "";

  var logArr = [];
  var latestLogTime = 0;
  var reqLogQtrs = 8; // request 8 qtrs of log data to start

  var statusWindow, gridWindow, dataWindow;

// -- JSON VAR INITS

  var callsB = 0, zonesB = 0, humCall = 0;
  var curData = [null, null, null, null, null, null, null];
  var sensorEnabled = [true, true, true, true]; // TSP, SUP, RET, AMB
  var zoneName = ["Z1", "Z2", "Z3","Z4", ""];
  var callsSince = "", zonesSince = "", humSince = "", dtmT = "";
  var titleT = "", fMem = 0, hvacZones = 0, hasHum = 0;
  var todayYYYY_MM_DD = "", timeZone = 0;
  var nowUnixTime = 0, sodUnixTime = 0;
  var serverLocalIP = "";

// -- INITIALIZATION

  function loadPage() {
    asyncLoadPage().catch(e => hvacBootFailure('Dashboard initialization failed: ' + e.message));
    return;
  }

  var URL = "/", lanIP = "", URLroute = "LAN";

  async function asyncLoadPage() {
    URLroute = "LAN";
    // -- continue
    document.getElementById('loadingDiv').innerHTML = "LOADING... "; //"from " + URLroute + " " + lanIP;
    goLiveNotAvail();
    stopDataRefresh(); 
    getJSONinit();
    getJSONsensors();
    getLogQtr(0); // start at most recent
    return;
  }

// -- CHECK IF SERVER ON SAME LAN

 // async function checkURL() { return; }


// -- PERIODIC DATA REFRESH AND LIVE DATA

  var dataRefreshON = false;
  var stopRefreshTime = 0;
  var dataRefreshID = 0, dataRefreshCount = 0;
  const DATAREFRESHINTVL = 2*60; // 2min graph refr
  const MAXDATAREFRESH = 10;

  var liveRefreshON = false;
  var liveSensorsID = 0, liveSensorsCount = 0;
  const LIVESENSORSINTVL = 5; // 5sec gauges refr
  const LIVEDATAINTVL = 60; // 1min graph refr while live
  const MAXLIVESENSORS = 100;

  function dataRefresh() {
    getJSONsensors();
    getLogData(DATAREFRESHINTVL*5);
    if (dataRefreshCount++ > MAXDATAREFRESH) haltRefresh();
    return;
  }
  function startDataRefresh() { 
    var id = Math.round(Math.random()*1000);
    if (dataRefreshID == 0 ) {
      dataRefreshID = setInterval(dataRefresh, DATAREFRESHINTVL*1000); 
      dataRefreshCount = 0;
      dataRefreshON= true;
    }
    document.getElementById('goRefresh').innerHTML = "<button onClick=\"haltRefresh();\" type=\"button\">STOP</button>";
    document.getElementById('refrText').innerHTML = 
      "<div style=\'color:green; font-style: bold;\'>refreshes every " + Math.round(DATAREFRESHINTVL/60) + "m</div>";
    document.getElementById('refrText').style.visibility = 'visible'; 
    return;
  }
  function stopDataRefresh() { 
    if (dataRefreshID != 0) { clearInterval(dataRefreshID); dataRefreshID = 0; }
    document.getElementById('goRefresh').innerHTML = "";
    document.getElementById('refrText').innerHTML = "refresh off";
    document.getElementById('refrText').style.visibility = 'visible';
    stopRefreshTime = Math.floor(Date.now() / 1000);
    return;
  }
  function haltRefresh() {
    stopDataRefresh();
    dataRefreshON = false;
    document.getElementById('goRefresh').innerHTML = "<button onClick=\"goRefresh();\" type=\"button\">START</button>"; 
    if (liveRefreshON)  endLiveSensors();
    //goLiveNotAvail();
  }
  function goRefresh() {
    document.getElementById('goRefresh').innerHTML = "<button onClick=\"haltRefresh();\" type=\"button\">STOP</button>"; 
    getJSONsensors();
    if (stopRefreshTime != 0) {
       stopRefreshTime = Math.floor(Date.now() / 1000) - stopRefreshTime; // convert to secs 
       getLogData(stopRefreshTime + DATAREFRESHINTVL); // in seconds
       stopRefreshTime = 0;
    }
    startDataRefresh();
    goLiveAvail(); 
  }

  function liveSensors() {
    if ((liveSensorsCount % Math.round(LIVEDATAINTVL/LIVESENSORSINTVL)) == 0) { // every 1 min
      getLogData(DATAREFRESHINTVL); 
      stopRefreshTime = Math.floor(Date.now() / 1000);
    }
    if (liveSensorsCount++ > MAXLIVESENSORS) { endLiveSensors(); return; }
    let pctLive = (100 - (100 * liveSensorsCount / MAXLIVESENSORS));
    endLiveAvail(~~pctLive);
    getJSONsensors();
    return;
  }
  function startLiveSensors() {
    stopDataRefresh();
    liveSensors();
    if (liveSensorsID == 0 ) {
      liveSensorsID = setInterval(liveSensors, LIVESENSORSINTVL*1000);
      liveSensorsCount = 0;
      liveRefreshON = true;
    }
    document.getElementById('refrText').innerHTML = 
      "<div style=\'color:green; font-style: bold;\'>graph refreshes every " + Math.round(LIVEDATAINTVL) + "s</div>";

    return;
  }
  function endLiveSensors() {
    if (liveSensorsID != 0 ) { clearInterval(liveSensorsID); liveSensorsID = 0; liveRefreshON= false; }
    liveSensorsCount = 0;
    JSONrequest2.abort();
    goLiveAvail();
    if (dataRefreshON) startDataRefresh();
    return;
  }
  function goLiveNotAvail() { 
    document.getElementById('goLive').innerHTML = ""; 
    return; 
  }
  function goLiveAvail() { 
    document.getElementById('goLive').innerHTML = "<button onClick=\"startLiveSensors();\" type=\"button\">GO LIVE</button>";
    return; 
  }
  function endLiveAvail(_pct) { 
    document.getElementById('goLive').innerHTML = "<button onClick=\"endLiveSensors();\" type=\"button\">END LIVE " 
      +  _pct + "%</button>"; 
    return;
  }

// -- JSON DATA REQUESTS 

// XHR readyState 0:UNSENT, 1:OPENED,2:HEADERS_RECEIVED,3:LOADING,4:DONE

  // W5100 has four sockets: serialize browser API requests.
  var requestQueue = [], requestActive = false;
  function pumpRequests() {
    if (requestActive || !requestQueue.length) return;
    const item = requestQueue.shift();
    requestActive = true;
    const done = () => { requestActive = false; pumpRequests(); };
    item.xhr.addEventListener('loadend', done, {once:true});
    try { item.xhr.open('GET', item.url, true); item.xhr.timeout = 60000; item.xhr.send(null); }
    catch(e) { item.xhr.removeEventListener('loadend',done); done(); console.log(e); }
  }
  function queueRequest(xhr,url) { requestQueue.push({xhr,url}); pumpRequests(); }
  var JSONrequest1 = new XMLHttpRequest();
  function getJSONinit() {
    var nocache = "?nocache=" + Math.random() * 1000000;
    JSONrequest1.onreadystatechange = function() {
      if ( (this.readyState == 4) &&  (this.status == 200) && (this.responseText != null) ) {
        var objJSON = {};
        try {
          objJSON = JSON.parse(this.responseText);
          titleT = objJSON.titleT;
          hvacZones = objJSON.hvacZones;
          if (objJSON.zoneName != undefined) {
            for (let z = 0; z < 4; z++) { zoneName[z] = ""; }
            for (let z = 0; z < objJSON.zoneName.length; z++) { zoneName[z] = objJSON.zoneName[z]; }
          }
          hasHum = objJSON.hasHum;
          todayYYYY_MM_DD = objJSON.todayYYYY_MM_DD;
          timeZone = objJSON.timeZone;
          serverLocalIP = objJSON.serverLocalIP;
          nowUnixTime = objJSON.nowUnixTime * 1000;
          sodUnixTime = objJSON.sodUnixTime * 1000;
        } catch (err) { titleT = "JSONinit(): " + err.name + " " + err.message; }
        unixTimeOffset = nowDate.getTime() 
          - (nowDate.getHours()*60*60 - nowDate.getMinutes()*60 - nowDate.getSeconds())*1000 
          - sodUnixTime;
        startSecs = nowUnixTime - 3 * (60*60*1000); // default start 3 hours back, JS uses mS
        if (hvacZones) { document.getElementById('zoneTable').style.display = 'block'; }
        document.getElementById('titleID').innerHTML = titleT;
        document.getElementById('givenDate').setAttribute("max", todayYYYY_MM_DD);
        document.getElementById('givenDate').value = todayYYYY_MM_DD;

      }
    }
    queueRequest(JSONrequest1, URL + "api/info" + nocache);
  }

  var JSONrequest2 = new XMLHttpRequest();
  function getJSONsensors() {
    var nocache = "?nocache=" + Math.random() * 1000000;
    JSONrequest2.onreadystatechange = function() {
      if ( (this.readyState == 4) &&  (this.status == 200) && (this.responseText != null) ) {
        var objJSON = {};
        try {
          objJSON = JSON.parse(this.responseText);
          callsB = objJSON.callsB;
          zonesB = objJSON.zonesB;
          for (let i = 0; i < objJSON.curData.length; i++) { curData[i] = objJSON.curData[i]; }
          sensorEnabled = [objJSON.tspEnabled, objJSON.supplyEnabled, objJSON.returnEnabled, objJSON.ambientEnabled].map(Boolean);
          humCall = objJSON.humCall;
          callsSince = objJSON.callsSince;
          zonesSince = objJSON.zonesSince;
          humSince = objJSON.humSince;
          dtmT = objJSON.dtmT;
          fMem = objJSON.fMem;
          drawGauges();
          
          // var URLtext = URLroute;
          //if (URLroute != "LAN") URLtext = "<button onClick=\"checkURL();\" title=\"CHECK IF SITE ON SAME LAN\">" + URLroute + "</button>"
           // "<a onCLick=\"checkURL();\" title=\"CHECK IF SITE ON SAME LAN\"><u>" + URLroute + "</u></a>";
          document.getElementById('fMemT').innerHTML = "[" + String(parseInt(fMem / 100) / 10) +"k] "; // + URLtext;

          document.getElementById('loadingDiv').style.display = 'none'; 
          document.getElementById('mainTable').style.display = 'block'; 
        } catch (err) { 
          document.getElementById('titleID').innerHTML = "JSONsensors():  " + err.name + " " + err.message;
        }
        document.getElementById('titleID').innerHTML = titleT;
      }
    }
    queueRequest(JSONrequest2, URL + "api/sensors" + nocache);
  }

// -- LOG FILES DATA REQUESTS

  var LOGrequest1 = new XMLHttpRequest();
  function getLogQtr(_reqQtr) {
    var nocache = "?nocache=" + Math.random() * 1000000;
    LOGrequest1.onreadystatechange = function() {
      if (this.readyState == 4) {  
        if (this.status != 200) {
          document.getElementById('dataInfo').textContent = 'Historical logs unavailable (HTTP '+this.status+'). Live monitoring remains available.';
          goLiveAvail(); startDataRefresh(); return;
        }
        if (this.status == 200) {
          if (this.responseText != null) {
            if (this.responseText.length > 10) {
              try {
                logArr.push(...JSON.parse(this.responseText));
              } catch (err) {
                document.getElementById('titleID').innerHTML = "JSONlogQtr():  " + err.name + " OFFSET:" + _reqQtr;
              }
            }
            filterLogArr(); // sort and remove dupl
            drawLogChart(); 
            const d = new Date;
            document.getElementById('dataInfo').innerHTML = d.toLocaleString() +
                " [" + ''.padStart(_reqQtr+1, '*') + ''.padStart(reqLogQtrs-_reqQtr-1,' ') + "] (" + logArr.length + ")" ; 
            if (++_reqQtr < reqLogQtrs) {
              getLogQtr(_reqQtr); //_reqQtr is an offset
            } else {
              goLiveAvail(); 
              startDataRefresh();
            }
          }
        }
      }
      return;
    }
    queueRequest(LOGrequest1, URL + "api/logs/data" + nocache + "&OFFSET=" + (_reqQtr).toString());
  }
  var LOGrequest2 = new XMLHttpRequest();
  function getLogData(_interval) {
    var nocache = "?nocache=" + Math.random() * 1000000;
    LOGrequest2.onreadystatechange = function() {
      if (this.readyState == 4) {  
        if (this.status == 200) {
          if (this.responseText != null) {
            if (this.responseText.length > 10) {
              try {
                logArr.push(...JSON.parse(this.responseText));
              } catch (err) {
                document.getElementById('titleID').innerHTML = "JSONlogQtr():  " + err.name + " " + err.message;
              }
            }
            filterLogArr(); // sort and remove dupl
            drawLogChart(); 
            const d = new Date;
            document.getElementById('dataInfo').innerHTML = d.toLocaleString() + " (" + logArr.length + ")" ; 
            stopRefreshTime = Math.floor(Date.now() / 1000);
          }
        }  else { console.log("getLogData() error: " + this.status); }
      }
      return;
    }
    queueRequest(LOGrequest2, URL + "api/logs/data" + nocache + "&SINCE=" + _interval.toString());
  }
  var LOGrequest3 = new XMLHttpRequest();
  function getLogDate(_YYMMDD) {
    var nocache = "?nocache=" + Math.random() * 1000000;
    LOGrequest3.onreadystatechange = function() {
      if (this.readyState == 4) {  
        if (this.status == 200) {
          if (this.responseText != null) {
            if (this.responseText.length > 10) {
              try {
                logArr.push(...JSON.parse(this.responseText));
              } catch (err) {
                document.getElementById('titleID').innerHTML = "JSONlogQtr():  " + err.name + " " + err.message;
              }
            }
            filterLogArr();//sort and remove dupl
            drawLogChart(); 
            document.getElementById('dataInfo').innerHTML = "20" + YYMMDD.substr(0,2) + "-" + 
              YYMMDD.substr(2,4) + "-" + YYMMDD.substr(4) + " retrieved (" + logArr.length + ")";
            goLiveAvail(); 
            startDataRefresh();
          }
        }  else { console.log("getLogDate() error: " + this.status); }
      }
      return;
    }
    YYMMDD = _YYMMDD;
    queueRequest(LOGrequest3, URL + "api/logs/data" + nocache + "&DATE=" + YYMMDD );
  }

// -- STATUS TEXT REQUESTS

  var STATrequest = new XMLHttpRequest();
  function getStatus() {
    var nocache = "?nocache=" + Math.random() * 1000000;
    STATrequest.onreadystatechange = function() {
      if ( (this.readyState == 4) &&  (this.status == 200) && (this.responseText != null) ) {
        statusWindow.document.getElementById('status').innerHTML = this.responseText;
        statusWindow.document.close();
      }
      return;
    }
    queueRequest(STATrequest, URL + "STATUS" + nocache);
  }

// -- RENDER GRAPHICS

  function drawGauges() {
    var curCtext = "";
    var hvacTDbg = "";
    var Goptions = {};
    var humText = "";
    var isOFF = false;

    var TSPoptions = {
      width: 75, height: 100,
      min: -1, max: 1, 
      redColor: '#DC7633', redFrom: .75, redTo: 1.5,
      greenColor: '#7DCEA0',greenFrom: -0.1, greenTo: .75,
      yellowColor: '#F9E79F',yellowFrom: -1.5, yellowTo: -0.1,
      minorTicks: 0.1
    };
    var THoptions = {
      width: 75, height: 100,
      min: 32, max: 200, 
      redColor: '#DC7633', redFrom: 150, redTo: 200,
      greenColor: '#EDBB99',greenFrom: 100, greenTo: 150,
      yellowColor: '#AED6F1',yellowFrom: 32, yellowTo: 65,
      minorTicks: 10
    };
    var TCoptions = {
      width: 75, height: 100,
      min: 32, max: 120, 
      redColor: '#DC7633', redFrom: 95, redTo: 200,
      greenColor: '#AED6F1',greenFrom: 50, greenTo: 80,
      yellowColor: '#85C1E9',yellowFrom: 32, yellowTo: 50,
      minorTicks: 10
    };
    var TOoptions = {
      width: 75, height: 100,
      min: 45, max: 120, 
      redColor: '#DC7633', redFrom: 90, redTo: 120,
      greenColor: '#7DCEA0',greenFrom: 60, greenTo: 90,
      yellowColor: '#AED6F1',yellowFrom: 45, yellowTo: 60,
      minorTicks: 10
    };

    switch (callsB) {
      case W1: 
        curCtext = "&rarr; HEAT &rarr;<br>stage 1"; 
        hvacTDbg = "#F6DDCC";
        Goptions = THoptions;
        break;
      case W2:
      case W21: 
        curCtext = "&rarr; HEAT &rarr;<br><div style=\"font-size:100%; color: red;\">stage 2</div>"; 
        hvacTDbg = "#F6DDCC";
        Goptions = THoptions;
        break; 
      case Y: 
        curCtext = "&rarr; COOL &rarr;";
        hvacTDbg = "#D6EAF8";
        Goptions = TCoptions;
        break; 
      default:
        curCtext = "HVAC off";
        hvacTDbg = "#EAECEE";
        Goptions = TOoptions;
        isOFF = true;
    }

    if (hasHum) {
      if (humCall) {
        humText = "<br><div style=\"font-size:100%; color: blue;\">HUMID on"
        + "<div style=\"font-size:50%; font-style: italic; display: block;\">since " + humSince + "</div>" + "</div>";
        if (isOFF) hvacTDbg = "#E9F7EF";
      } else {
        humText = "<br><div style=\"font-size:75%;\">humid OFF"
         + "<div style=\"font-size:50%; font-style: italic; display: block;\">since " + humSince + "</div>" + "</div>";
      }
    } else { 
      humText = ""; 
    }

    function renderGauge(id, label, value, enabled, options) {
      const el = document.getElementById(id);
      el.parentElement.style.opacity = enabled ? '1' : '0.45';
      if (!enabled || value === null || !Number.isFinite(value)) {
        el.textContent = enabled ? 'unavailable' : 'disabled';
        el.style.minHeight = '75px';
        return;
      }
      el.style.minHeight = '';
      const data = google.visualization.arrayToDataTable([['Label','Value'],[label,value]]);
      new google.visualization.Gauge(el).draw(data, options);
    }
    renderGauge('chartTSPdiv', 'inH20', curData[0], sensorEnabled[0], TSPoptions);
    renderGauge('chartSTdiv', 'temp', curData[1], sensorEnabled[1], Goptions);
    renderGauge('chartRTdiv', 'temp', curData[3], sensorEnabled[2], Goptions);
    renderGauge('chartATdiv', 'temp', curData[5], sensorEnabled[3], TOoptions);

    document.getElementById('callText').innerHTML = curCtext
     + "<div style=\"font-size:50%; font-style: italic; display: block;\">since " + callsSince + "</div>"
     + humText;
    document.getElementById('hvacTD1').style.backgroundColor = hvacTDbg;
    document.getElementById('hvacTD2').style.backgroundColor = hvacTDbg;
    document.getElementById('hvacTD3').style.backgroundColor = hvacTDbg;

    document.getElementById('RHdiv').innerHTML = "humidity<br>" + (curData[4] === null ? "&mdash;" : curData[4] + "%");
    document.getElementById('SHdiv').innerHTML = "humidity<br>" + (curData[2] === null ? "&mdash;" : curData[2] + "%");
    document.getElementById('AHdiv').innerHTML = "humidity<br>" + (curData[6] === null ? "&mdash;" : curData[6] + "%");

    for (let z = 0; z < 4; z++) {
      var isOpen = ( (zonesB & (1 << z)) && !isOFF); // && !humCall );
      zoneID = "zone" + (z+1);
      document.getElementById(zoneID).textContent = zoneName[z];
      document.getElementById(zoneID).style.backgroundColor = isOpen ? hvacTDbg : "#EAECEE";
      document.getElementById(zoneID).style.borderColor = isOpen ? "#1E8449" : "#FFFFFF";
      document.getElementById(zoneID).style.color = isOpen ? "#145A32" : "#566573";
    }
  }

  // SD records intentionally retain legacy Eastern wall-clock epoch format.
  // Rebuild those date components in browser local time for chart labels.
  function wallClockDate(epoch) {
    const d = new Date(epoch * 1000);
    return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds());
  }
  function drawLogChart() {
    var logData = new google.visualization.DataTable();
    logData.addColumn('date', 'unixTime');        // 0

    logData.addColumn('number', 'zone1W1');       // 1 
    logData.addColumn('number', 'zone1W2');
    logData.addColumn('number', 'zone1Y');
    logData.addColumn('number', 'zone2W1');
    logData.addColumn('number', 'zone2W2');
    logData.addColumn('number', 'zone2Y');
    logData.addColumn('number', 'zone3W1');
    logData.addColumn('number', 'zone3W2');
    logData.addColumn('number', 'zone3Y');
    logData.addColumn('number', 'zone4W1');
    logData.addColumn('number', 'zone4W2');
    logData.addColumn('number', 'zone4Y');         // 12

    logData.addColumn('number', 'hum');            // 13 

    logData.addColumn('number', 'suptemp');        // 14
    logData.addColumn({type:'string', role:'annotation'});  // 15

    logData.addColumn('number', 'rettemp');        // 16
    logData.addColumn({type:'string', role:'annotation'});  // 17

    logData.addColumn('number', 'rethum');        // 18
    logData.addColumn({type:'string', role:'annotation'});  // 19

    logData.addColumn('number', 'tsp');           // 20
    logData.addColumn({type:'string', role:'annotation'});  // 21
    logData.addColumn('number', 'tspoffset');     // 22

    var maxTemp = 0, maxTempRange = 125, maxTSP = -99, minTSP = 99;
    var avgRetTemp = 0, avgSupTemp = 0; 
    var minTSPrange = -1/4, maxTSPrange = 1, barV = [ -0.9/4, -0.7/4, -0.5/4, -0.3/4, -0.1/4 ];
    var vLaxisTicks = [ {v:-0.25, f:''}, 
        {v:-0.7/4, f:zoneName[0]},{v:-0.5/4, f:zoneName[1]}, {v:-0.3/4, f:zoneName[2]},{v:-0.1/4, f:zoneName[3]}, 
        {v:0, f:''}, 0.25, 0.5, {v:0.75,f:'TSP \"'}, {v:1,f:''} ];
    if (!hvacZones) 
      vLaxisTicks = [ {v:-0.25, f:''}, 
        {v:-0.7/4, f:'HVAC'}, 
        {v:0, f:''}, 0.25, 0.5, {v:0.75,f:'TSP \"'}, {v:1,f:''} ];

    //var vLaxisTicks = [ {v:-0.25, f:''}, 0, 0.25, 0.5, {v:0.75,f:'TSP \"'}, {v:1,f:''} ];
    var vRaxisTicks = [ {v:0 ,f:''}, {v:25 ,f:'25%'}, {v:50 ,f:'50%'}, {v:62.5,f:'%H'}, 
      {v:75 ,f:'75\u00B0'}, {v:100 ,f:'100\u00B0'}, {v:125,f:'\u00B0F'} ];
    var row = 0;

    for (let i = 0; i < logArr.length; i++) {
      var tspOK = true, rtnOK = true, supOK = true, ambOK = true;
      // unixtime[0], calls[1], zones[2], hum[3], tsp[4], rt[5], rh[6], st[7], sh[8], at[9], ah[10],
      //   event[11], millis[12], fmem[13], tsp.stat[14], tsp.offset[15], rtn.stat[16], sup.stat[17], amb.stat[18]
      if (logArr[i][0] == undefined) continue;
      if (startSecs && (logArr[i][0]*1000 < startSecs)) continue;
      if (endSecs && (logArr[i][0]*1000 > endSecs)) continue;

      if (logArr[i][14] && (logArr[i][14] != tspStatOK)) tspOK = false;
      if (logArr[i][16] && (logArr[i][16] != shtStatOK)) rtnOK = false;
      if (logArr[i][17] && (logArr[i][17] != shtStatOK)) supOK = false;

      if (Math.abs(logArr[i][4]) > 10) tspOK = false;
//      if (tspOK && (logArr[i][4] > 0.5)) {
//        minTSPrange = -1; maxTSPrange = 4; barV = [ -0.9, -0.7, -0.5, -0.3, -0.1 ]; 
      if (tspOK && (logArr[i][4] > 0.75)) {
        minTSPrange = -1/2; maxTSPrange = 2; barV = [ -0.9/2, -0.7/2, -0.5/2, -0.3/2, -0.1/2 ]; 
        vLaxisTicks = [ {v:-1, f:''}, 
          {v:-0.7, f:zoneName[0]},{v:-0.5, f:zoneName[1]}, {v:-0.3, f:zoneName[2]},{v:-0.1, f:zoneName[3]}, 
          {v:0, f:''}, 1, 2, {v:3,f:'TSP \"'}, {v:4,f:''} ];
        if (!hvacZones) 
          vLaxisTicks = [ {v:-0.25, f:''}, 
          {v:-0.7/4, f:'HVAC'}, 
          {v:0, f:''}, 0.25, 0.5, {v:0.75,f:'TSP \"'}, {v:1,f:''} ];
        //vLaxisTicks = [ {v:-1, f:''}, 0, 1, 2, {v:3,f:'TSP \"'}, {v:4,f:''} ];
      }

      callsB = logArr[i][1];
      humCall = logArr[i][3];
      if (callsB == 0b0111) callsB = humCall = 0; // system is off
      zonesB = logArr[i][2]; // if no zones, zone 1 is assumed
      maxTemp = Math.max(maxTemp, logArr[i][5], logArr[i][7], logArr[i][9]);
//      if (logArr[i][4] > maxTSP) { maxTSP = logArr[i][4]; maxTSProw = row; }
//      if (logArr[i][4] < minTSP) { minTSP = logArr[i][4]; minTSProw = row; }
      avgRetTemp += logArr[i][5];
      avgSupTemp += logArr[i][7];

      logData.addRow([
        wallClockDate(logArr[i][0]),  // [0] hAxis unixtime in mS adj to tz 

        ((callsB & W1) && (zonesB & 0b0001)) ? barV[1] : null,    // [1] 0
        ((callsB & W2) && (zonesB & 0b0001)) ? barV[1] : null,
        ((callsB & Y)  && (zonesB & 0b0001)) ? barV[1] : null,
        ((callsB & W1) && (zonesB & 0b0010)) ? barV[2] : null,
        ((callsB & W2) && (zonesB & 0b0010)) ? barV[2] : null,
        ((callsB & Y)  && (zonesB & 0b0010)) ? barV[2] : null,
        ((callsB & W1) && (zonesB & 0b0100)) ? barV[3] : null,
        ((callsB & W2) && (zonesB & 0b0100)) ? barV[3] : null,
        ((callsB & Y)  && (zonesB & 0b0100)) ? barV[3] : null,
        ((callsB & W1) && (zonesB & 0b1000)) ? barV[4] : null,
        ((callsB & W2) && (zonesB & 0b1000)) ? barV[4] : null,
        ((callsB & Y)  && (zonesB & 0b1000)) ? barV[4] : null,   // [12] 11

        (humCall) ? barV[0] : null,                      // [13] 12 hum

        (logArr[i][7] && supOK) ? logArr[i][7] : null,        // [14] 13 st
        null,                                                 // [15] annot

        (logArr[i][5] && rtnOK) ? logArr[i][5] : null,        // [16] 14 rt
        null,                                                 // [17] annot

        (logArr[i][6] && rtnOK) ? logArr[i][6] : null,        // [18] 15 rh
        null,                                                 // [19] annot

        (tspOK) ? Math.round(logArr[i][4]*100)/100 : null,    // [20] 16 tsp
        null,                                                 // [21] annot

        (tspOK) ? Math.round(logArr[i][15]*100)/100 : 0       // [22] 17 tsp.offset 
      ]);
      row++;
    }
    if (logData.getNumberOfRows() < 4) return;
    logData.sort(0);
    avgRetTemp /= logArr.length;
    avgSupTemp /= logArr.length;
    var retColor = '#00008B'; // cold
    var supColor = '#8B0000'; // hot
    if (avgRetTemp > avgSupTemp) { var s = retColor; retColor = supColor; supColor = s; }    
    var maxTSProw = 0;
    for (let i = 1; i<(logData.getNumberOfRows()-4); i++) {
      if ( ( logData.getValue(i, 22) != logData.getValue(i-1, 22) ) // if tsp.offset chgd and next 3 are same 
        && ( logData.getValue(i, 22) == ((logData.getValue(i+1, 22) + logData.getValue(i+2, 22) + logData.getValue(i+3, 22)) / 3) ) )  
        logData.setValue(i, 21, "\u00A4");        // then mark that the was tsp reset
      if (logData.getValue(i, 20) > maxTSP) { maxTSP = logData.getValue(i, 20); maxTSProw = i; }
      if (logData.getValue(i, 20) < minTSP) { minTSP = logData.getValue(i, 20); minTSProw = i; }
    }
    logData.removeColumn(22); // tsp.offset not needed now
    logData.setValue(maxTSProw, 21, '\u2190 ' + 'TSP ' + Math.round(maxTSP*100)/100 + '\"');

    if (maxTemp < 100) { 
      maxTempRange = 100; 
      //vRaxisTicks = [ {v:0 ,f:''}, 20, 40,  {v:50,f:'%H'}, 60, 80, {v:100,f:'\u00B0F'} ];
      vRaxisTicks = [ {v:0 ,f:''}, {v:20 ,f:'20%'}, {v:40 ,f:'40%'}, {v:50,f:'%H'}, 
        {v:60 ,f:'60\u00B0'}, {v:80 ,f:'80\u00B0'}, {v:100,f:'\u00B0F'} ]; 
    }
    logData.setValue(Math.trunc(logData.getNumberOfRows() / 2), 15, 'SUP \u00B0F \u2192');
    logData.setValue(Math.trunc(logData.getNumberOfRows() / 4), 17, 'RET \u00B0F \u2192');
    logData.setValue(Math.trunc(logData.getNumberOfRows() * 3 / 4), 19, 'RET %H \u2192');
    // **if on nulldata point label not shown

    document.getElementById(prevBut).style.backgroundColor = '#FFFFFF';
    document.getElementById(currBut).style.backgroundColor = '#EAECEE';
    prevBut = currBut;

    var options = {
      title: '',
      chartArea: { top: 0, width: '100%', height: '85%', backgroundColor: '#FFFFFF' },
      legend: { position: 'top' },
      connectSteps: false,
      isStacked: false,
      areaOpacity: 0,
      lineWidth: 8,
      targetAxisIndex: 0,
      series: {
        0: { type: 'steppedArea', visibleInLegend: false, color: '#e67e22' }, // was #fdebd0
        1: { type: 'steppedArea', visibleInLegend: false, color: '#e63d22' }, // was #e67e22
        2: { type: 'steppedArea', visibleInLegend: false, color: '#aed6f1' },
        3: { type: 'steppedArea', visibleInLegend: false, color: '#e67e22' },
        4: { type: 'steppedArea', visibleInLegend: false, color: '#e63d22' },
        5: { type: 'steppedArea', visibleInLegend: false, color: '#aed6f1' },
        6: { type: 'steppedArea', visibleInLegend: false, color: '#e67e22' },
        7: { type: 'steppedArea', visibleInLegend: false, color: '#e63d22' },
        8: { type: 'steppedArea', visibleInLegend: false, color: '#aed6f1' },
        9: { type: 'steppedArea', visibleInLegend: false, color: '#e67e22' },
        10: { type: 'steppedArea', visibleInLegend: false, color: '#e63d22' },
        11: { type: 'steppedArea', visibleInLegend: false, color: '#aed6f1' },
        12: { type: 'steppedArea', visibleInLegend: false, color: '#329932', lineWidth: 6 }, // was #abebc6
        13: { type: 'line', visibleInLegend: false, color: supColor, lineWidth: 2, targetAxisIndex: 1 },
        14: { type: 'line', visibleInLegend: false, color: retColor, lineWidth: 2, targetAxisIndex: 1 },
        15: { type: 'line', visibleInLegend: false, color: 'green', lineWidth: 2, targetAxisIndex: 1 },
        16: { type: 'line', visibleInLegend: false, color: 'indigo',lineWidth: 2, targetAxisIndex: 0 }
      },
      vAxes: {
        0: {
              viewWindow: { max: maxTSPrange, min: minTSPrange},
              //baselineColor: 'none',
              ticks: vLaxisTicks,
              textStyle: {color: 'indigo', format: '#.0', italic: true, fontSize: 10},
              textPosition: 'in'
              //ticks: []
            },
        1: {
              viewWindow: { max: maxTempRange, min: 0},
              ticks: vRaxisTicks,
              textStyle: {color: 'black', format: '0', fontSize: 10},
              title: '', 
              textPosition: 'in'
           }
      },
     hAxis: {
          textStyle: {italic: true, fontSize: 10},
          slantedText: true,
          slantedTextAngle: 90,
      }
    };

    var chart = new google.visualization.ComboChart(document.getElementById('chart_div'));
    chart.draw(logData, options);
  }

// -- BUTTON FUNCTIONS

  function showToday() {
    startSecs = sodUnixTime; //start of day
    endSecs = 0;
    currBut = 'butToday';
    drawLogChart();
    return;
  }
  function show6hours() {
    startSecs = nowUnixTime - 6*(60*60*1000); endSecs = 0;
    currBut = 'but6h';
    drawLogChart();
    return;
  }
  function show3hours() {
    startSecs = nowUnixTime - 3*(60*60*1000); endSecs = 0;
    currBut = 'but3h';
    drawLogChart();
    return;
  }
  function show1hour() {
    startSecs = nowUnixTime - 1*(60*60*1000); endSecs = 0;
    currBut = 'but1h';
    drawLogChart();
    return;
  }
  function showAll() {
    startSecs = 0; endSecs = 0;
    currBut = 'butAll';
    drawLogChart();
    return;
  }

  function givenDateChart() {
    givenDate = document.getElementById('givenDate').value; //YYYY-MM-DD
    startSecs = Date.parse(givenDate + "T00:00:00Z"); // - unixTimeOffset;
    if ( (startSecs == sodUnixTime) || (startSecs > nowUnixTime) ) { endSecs = 0; currBut = 'butToday'; drawLogChart(); return; }
    endSecs = startSecs + (24*60*60*1000);
    currBut = 'givenDate';
    if (startSecs == (sodUnixTime - 24*60*60*1000)) { drawLogChart(); return; } // we have yday data already
    goLiveNotAvail();
    haltRefresh();
    document.getElementById('dataInfo').innerHTML = "LOADING " + givenDate + "...";
    getLogDate(givenDate.substring(2,4) + givenDate.substring(5,7) + givenDate.substring(8)); 
  }
  function showGrid() {
    if (gridWindow && !gridWindow.closed) { gridWindow.close(); return; } // reclick will close
    gridWindow = window.open("", "HVACGRID", "width=500,height=700");
    gridWindow.document.write("<tt><pre>");
    const d = new Date;
    gridWindow.document.write(d.toLocaleString() + "\n");

    const zs = [ "Z1 ", "Z2 ", "Z3 ", "Z4 " ];
    var eN = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];            // room for growth
    var zTSPavg = [...Array(5)].map(e=>Array(16)); //[4, 16]
    var zRTavg  = [...Array(5)].map(e=>Array(16)); //[4, 16]
    var zSTavg  = [...Array(5)].map(e=>Array(16)); //[4, 16]
    var zRHavg  = [...Array(5)].map(e=>Array(16)); //[4, 16]
    var zN   = [...Array(5)].map(e=>Array(16)); //[4, 16]

    for (let c=0; c<5; c++) 
      for (let z=0; z<16; z++) 
        zTSPavg[c][z] = zRTavg[c][z] = zSTavg[c][z] = zRHavg[c][z] = zN[c][z] = 0;
    for (let i = 0; i < logArr.length; i++) { 
      if (startSecs && (logArr[i][0]*1000 < startSecs)) continue;
      if (endSecs && (logArr[i][0]*1000 > endSecs)) continue;
      var e = logArr[i][11]; // event type
      if( (e >= 0) && (e < 10) ) eN[e]++;
      // only aggregate if TIMED_LOG_EVENT (1) and CALL_CHG_EVENT (2) 
      if ((e != 1) && (e != 2)) continue;
      var c;
      var calls = logArr[i][1];
      switch (calls) {
        case W1:  c = 0; break;
        case W2:  c = 1; break;
        case W21: c = 1; break;
        case Y:   c = 2; break;
        default:  c = (logArr[i][3]) ? 3 : 4; // hum only is on or system is off
      }
      // skip aggregation if any sensor status not ok
      if ((logArr[i][14] != tspStatOK && logArr[i][14] != 0) || (logArr[i][16] != shtStatOK) || (logArr[i][17] != shtStatOK)) continue;
      var z = logArr[i][2]; // logArr[i][2] is zone set, if no zones, zone 1 is assumed
      zTSPavg[c][z] += logArr[i][4]; 
      zRTavg[c][z]  += logArr[i][5];
      zSTavg[c][z]  += logArr[i][7];
      zRHavg[c][z]  += logArr[i][6];
      zN[c][z] += 1;
    }

    gridWindow.document.write("EVENTS         RESTART TIMED   CHANGE  SENSCHG SENSRST TOTAL\n");
    var t = "";
    switch (currBut) {
      case 'but1h':     t = "last 1 hr"; break;
      case 'but3h':     t = "last 3 hrs"; break;
      case 'but6h':     t = "last 6 hrs"; break;
      case 'butToday':  t = "since today"; break;
      case 'butAll':    t = "all retrieved"; break;
      case 'givenDate': t = document.getElementById('givenDate').value; break;
      default:          t = "some data";
    }
    gridWindow.document.write(t.padEnd(15, " "));
    for (let e =0; e<5; e++) { var a = eN[e]; gridWindow.document.write(a.toFixed(0).padEnd(8, " ")); }
    var m = eN.reduce(function(t, e){return t + e;}, 0); gridWindow.document.write(m.toFixed(0));
    gridWindow.document.write("\n\n");

    const zB = [
     0b0000, 
     0b0001, 0b0010, 0b0100, 0b1000,
     0b0011, 0b0110, 0b1100, 0b0101, 0b1001, 0b1010, 
     0b0111, 0b1110, 0b1101, 0b1011, 
     0b1111
     ];
    gridWindow.document.write("ACTIVE ZONES" + "       "+ "W1(ht)  W2(ht)  Y(ac)   Hum     Off\n");
    for (let j = 0; j<16; j++) {
      var i = zB[j];
      var n=0; for (let c=0; c<4; c++) n += zN[c][i]; if (!n) continue;
      for (let z = 0; z<4; z++) { gridWindow.document.write((i & (1 << z)) ? zs[z] : "-  "); } 
      gridWindow.document.write(" TSP\"  ");
      for (let c = 0; c<5; c++) { 
        var a = zN[c][i] ? (zTSPavg[c][i] / zN[c][i]) : 0;
        gridWindow.document.write(a ? a.toFixed(2).padEnd(8, " ") : "-       "); }
      gridWindow.document.write("\n            " + "  RT&deg;  ");
      for (let c = 0; c<5; c++) { 
        var a = zN[c][i] ? (zRTavg[c][i] / zN[c][i]) : 0;
        gridWindow.document.write(a ? a.toFixed(0).padEnd(8, " ") : "-       "); }
      gridWindow.document.write("\n            " + "  ST&deg;  ");
      for (let c = 0; c<5; c++) { 
        var a = zN[c][i] ? (zSTavg[c][i] / zN[c][i]) : 0;
        gridWindow.document.write(a ? a.toFixed(0).padEnd(8, " ") : "-       "); }
      gridWindow.document.write("\n            " + "  RH%  ");
      for (let c = 0; c<5; c++) { 
        var a = zN[c][i] ? (zRHavg[c][i] / zN[c][i]) : 0;
        gridWindow.document.write(a ? a.toFixed(0).padEnd(8, " ") : "-       "); }
      gridWindow.document.write("\n            " + "    n  ");
      for (let c = 0; c<5; c++) { 
        n = zN[c][i];
        gridWindow.document.write(n ? n.toFixed(0).padEnd(8, " ") : "-       "); }
      gridWindow.document.write("\n");
    }
    gridWindow.document.write("</pre></tt>");
    return;
  }

// -- LOG DATA FUNCTIONS

  function filterLogArr() {
    var logArrF = logArr.filter( function(a) {return a[0]!==undefined;} );
    //logArrF.sort( function(a,b) { return a[0]-b[0]; } );
    logArrF.sort(function(a,b) { return (a[0]-b[0]) || (a[12]-b[12]); });
    // remov dupl if time [0] and millis [12] are same
    logArr = logArrF.filter( function(a,i,r) {return !((i>0)&&(r[i][0]==r[i-1][0])&&(r[i][12]==r[i-1][12]));} );
    latestLogTime = logArr.length ? logArr[logArr.length-1][0] : 0;
    //accept param for MAX length and if over then use .filter(function(a,i,r){return (i>(MAX-r.length);});
    return;   
  }

  function showLogArr() {
    // unixtime[0], calls[1], zones[2], hum[3], tsp[4], rt[5], rh[6], st[7], sh[8], at[9], ah[10],
    //   event[11], millis[12], fmem[13], tsp.stat[14], tsp.offset[15], rtn.stat[16], sup.stat[17], amb.stat[18]

    if (dataWindow && !dataWindow.closed) { dataWindow.close(); return; } // reclick will close
    dataWindow = window.open("", "logArr", "width=1025,height=1000");
    dataWindow.document.body.innerHTML = "";
    filterLogArr();
    if (!logArr.length) { dataWindow.document.body.textContent = "No log data"; return; }
    var _dfrom = new Date(logArr[0][0] * 1000);
    var _dto = new Date(logArr[logArr.length - 1][0] * 1000);
    var _title = titleT + " " + _dfrom.toISOString() + " to " + _dto.toISOString();

    var _cols = logArr[0].length, _half1 = Math.floor(_cols / 2), _half2 = _cols - _half1;
    dataWindow.document.write("<style>.TIMED{}</style><script>"
       + "var _hidden = false; function _toggle() {"
        + "document.styleSheets[0].cssRules[0].style.visibility = _hidden ? \'visible\' : \'collapse\';_hidden = !_hidden;"
        + "document.getElementById('_button').innerHTML = _hidden ? \'SHOW ALL\' : \'SHOW EVENTS\';}"
        + "var _logArr = []; function _dnld() {var _csv = \'data:text/csv;charset=utf-8,\';"
          + "for (let i = 0; i < _logArr.length; i++){_csv += _logArr[i].join(\',\') + \'\\n\';};"
          + "var _uri = encodeURI(_csv);var _l = document.createElement(\'a\');_l.setAttribute(\'href\', _uri);"
          + "_l.setAttribute(\'download\', \'LOGDATA.CSV\');document.body.appendChild(_l);_l.click();_l.remove();}"
      + "</"+"script>");
    dataWindow.document.write("<tt><table style=\'border-collapse: collapse;\'>"
       + "<tr><td colspan=" + _half1.toString() + " id=\'title\' style=\'text-align:left; font-size: 75%; background-color: #EAECEE\'>" + _title + "</td>"
       + "</td><td colspan=" + _half2.toString() + " style=\'text-align:right; background-color: #EAECEE\'>"
        + "<button onClick=\'_dnld()\'>DOWNLOAD</button> "
        + "<button id=\'_button\' onClick=\'_toggle()\'>SHOW EVENTS</button> "
        + "<button onClick=\'window.close()\' type=\'button\'>CLOSE</button>"
      + "</td></tr>");

    dataWindow.document.write("<tr style=\'background-color: #EAECEE;\'>");
    var _td = "<td style=\"text-align: right; border: 1px solid #FFFFFF;\">";
      dataWindow.document.write(_td + "UTC</td>");
      dataWindow.document.write(_td + "CALLS</td>");
      dataWindow.document.write(_td + "ZONES</td>");
      dataWindow.document.write(_td + "HUM</td>");
      dataWindow.document.write(_td + "TSP</td>");

      dataWindow.document.write(_td + "RT</td>");
      dataWindow.document.write(_td + "RH</td>");
      dataWindow.document.write(_td + "ST</td>");
      dataWindow.document.write(_td + "SH</td>");
      dataWindow.document.write(_td + "AT</td>");
      dataWindow.document.write(_td + "AH</td>");

      dataWindow.document.write(_td + "CODE</td>");
      dataWindow.document.write(_td + "MILLIS</td>");
      dataWindow.document.write(_td + "fMEM</td>");
      dataWindow.document.write(_td + "Pstat</td>");
      dataWindow.document.write(_td + "Pdrift</td>");
      dataWindow.document.write(_td + "Rstat</td>");
      dataWindow.document.write(_td + "Sstat</td>");
      dataWindow.document.write(_td + "Astat</td>");
    dataWindow.document.write("<tr>");
    var _events = ["STARTup", "(intvl)", "CALLchg", "SENSchg", "SENSreset", "CYCLEboot", "WEBreboot", "TSPcalib"]; // 9ch max pref
    dataWindow.document.write("<tr>");
    for (let i = 0; i < logArr.length; i++) {
      dataWindow.document.write("<script>_logArr.push(...[[" + logArr[i] + "]]);</"+"script>");
      var _d = new Date(logArr[i][0] * 1000);
      var _trcolor = "#FFFFFF", _class = "";
      switch (logArr[i][11]) {
        case 0: _trcolor = "#F0FFFF"; break; //start
        case 1: _trcolor = "#FFFFFF"; _class = "class=\'TIMED\' "; break;
        case 2: _trcolor = "#d0f0c0"; break;
        case 3: _trcolor = "#FFFDD0"; break;
        case 4: _trcolor = "#FAD5A5"; break;
        case 5: _trcolor = "#d1dede"; break; // cycle boot
        case 6: _trcolor = "#b2bebe"; break; // web reboot
      }
      dataWindow.document.write("<tr " + _class);
      dataWindow.document.write("style=\'background-color: " + _trcolor + ";\'>");
      for (let j = 0; j < logArr[i].length; j++) {
        var _tdcolor = _trcolor;
        if (j==1 && logArr[i][j]) _tdcolor = "#d0f0c0";
        if (j==3 && hasHum && logArr[i][j]) _tdcolor = "#d0f0c0";
        dataWindow.document.write("<td style=\'text-align: right; border: 1px solid #EAECEE; background-color: "  + _tdcolor + "\'>");
        var _text = logArr[i][j];
        if (j==0) _text = _d.toISOString();
        if (j==1 || j==2) _text = "0b" + logArr[i][j].toString(2).padStart(4, "0");
        if (j==2 && !hvacZones) _text = "- ";
        if (j==3 && !hasHum) _text = "- ";
        if (j==14 || j==16 || j==17 || j==18) _text = "0x" + (logArr[i][j]).toString(16).padStart(4, "0").toUpperCase();
        if (j==11 && logArr[i][j]>=0 && logArr[i][j]<=_events.length) _text = _events[logArr[i][j]];
        dataWindow.document.write(_text);
        dataWindow.document.write("</td>");
      }
      dataWindow.document.write("</tr>");
    }
    dataWindow.document.write("</table></tt>");
    return;
  }

  function _showStatus() {
    if (statusWindow && !statusWindow.closed) { statusWindow.close(); return; } // reclick will close
    statusWindow = window.open("", 'status', 'popup,width=550,height=900');
    statusWindow.document.body.innerHTML = 
      "<!DOCTYPE html><html><head></head>"
        + "<head><link rel=\'icon\' href=\'data:,\'><meta name=\'viewport\' content=\'width=device-width\'>" 
        + "<style>button { border-radius: 2px; background-color: #FFFFFF; border: 1px solid #EAECEE; }</style>" 
        + "<body><tt><table style=\'width: 100%; border-collapse: collapse; background-color: #EAECEE\'><tr>"
          + "<td id=\'title\' style=\'text-align:left;\'>" + titleT + "</td>"
          + "</td><td style=\'text-align:right;\'>"
            + "<button onClick=\"location.href='/FILES'\">FILES</button> "
            + "<button onClick=\'window.close()\' type=\'button\'>CLOSE</button>"
          + "</td>"
        + "</tr></table></tt>"
        + "<div id=\'status\'><tt>LOADING...</tt></div>"
      + "</body></html>";
    getStatus();
    return;
  }

// -- END SCRIPTS


// Stage 4B2 LOGS-only manager. No arbitrary upload/rename or access codes in URLs.
function startLogManager() {
  document.title='HVACMON logs';
  const style=document.createElement('style');
  style.textContent='#hvac-app.logmgr{display:block;width:auto;max-width:740px;margin:20px auto;padding:0 12px} .logmgr *{text-align:left;white-space:normal} .logmgr table{width:100%;border-collapse:collapse} .logmgr th,.logmgr td{padding:8px;border-bottom:1px solid #ddd} .logmgr button{padding:7px;cursor:pointer} .logmgr input{padding:7px} .logmgr a{margin-right:8px}';
  document.head.appendChild(style); hvacRoot.className='logmgr';
  hvacRoot.innerHTML=`<h2>HVAC monitor — SD logs</h2><p><a href="/">Dashboard</a><a href="/STATUS">Diagnostics</a><a href="/CONFIG">Configuration</a></p><p><button id="log-refresh">Refresh list</button> <button id="log-reboot">Reboot monitor</button></p><p>Download raw log files. Older logs can be deleted with the admin code; today's and future logs are protected.</p><p><label>Filter filename <input id="log-filter" placeholder="YYMMDD"></label></p><p><label>Admin code (delete or reboot only) <input id="log-auth" type="password" maxlength="32" autocomplete="off"></label></p><p id="log-message" role="status">Loading...</p><table><thead><tr><th>Log file</th><th>Bytes</th><th>Actions</th></tr></thead><tbody id="log-rows"></tbody></table>`;
  hvacBoot.hidden=true;
  const el=id=>document.getElementById(id), msg=el('log-message');
  let records=[], busy=false, today='';
  function draw() {
    const q=el('log-filter').value.trim().toUpperCase(), rows=el('log-rows'); rows.replaceChildren();
    for(const f of records.filter(f=>f.name.toUpperCase().includes(q))) {
      const tr=rows.insertRow();tr.insertCell().textContent=f.name;tr.insertCell().textContent=Number(f.bytes).toLocaleString();
      const actions=tr.insertCell(), a=document.createElement('a');a.textContent='Download';a.href='/api/logs/download?NAME='+encodeURIComponent(f.name);a.download=f.name;actions.appendChild(a);
      const del=document.createElement('button');del.textContent='Delete';del.disabled=busy||!today||f.name.slice(0,6)>=today;del.onclick=()=>removeLog(f.name);actions.appendChild(del);
    }
  }
  async function jsonRequest(url,options={}) {
    const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),60000);
    try {const r=await fetch(url,{...options,cache:'no-store',signal:controller.signal});const data=await r.json();if(!r.ok)throw Error(data.error||('HTTP '+r.status));return data;}
    finally {clearTimeout(timer);}
  }
  function lock(value){busy=value;el('log-refresh').disabled=value;el('log-reboot').disabled=value;draw();}
  async function refresh(){if(busy)return;lock(true);msg.textContent='Reading SD log directory...';
    try {const info=await jsonRequest('/api/info');today=info.clockValid&&/^\d{4}-\d{2}-\d{2}$/.test(info.todayYYYY_MM_DD)?info.todayYYYY_MM_DD.replace(/-/g,'').slice(2):'';
      const data=await jsonRequest('/api/logs');records=(data.files||[]).filter(f=>/^\d{8}\.arr$/i.test(f.name)).sort((a,b)=>b.name.localeCompare(a.name));msg.textContent=records.length+' log files';}
    catch(e){records=[];today='';msg.textContent='Log inventory unavailable: '+e.message;}
    finally{lock(false);}
  }
  async function action(path,code){return jsonRequest(path,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({AUTH:code}).toString()});}
  async function removeLog(name){if(busy||!today||name.slice(0,6)>=today)return;if(!confirm('Permanently delete '+name+'? Download a backup first.'))return;let code=el('log-auth').value;el('log-auth').value='';if(!code){msg.textContent='Enter the admin code first.';return;}lock(true);
    try {await action('/api/logs/delete?NAME='+encodeURIComponent(name),code);records=records.filter(f=>f.name!==name);msg.textContent='Deleted '+name;}
    catch(e){msg.textContent='Delete failed: '+e.message;}finally{code='';lock(false);}
  }
  async function reboot(){if(busy||!confirm('Restart this HVAC monitor?'))return;let code=el('log-auth').value;el('log-auth').value='';if(!code){msg.textContent='Enter the admin code first.';return;}lock(true);
    try{await action('/api/reboot',code);msg.textContent='Restart requested. Reload after the monitor has restarted.';}
    catch(e){msg.textContent='Restart response: '+e.message+'; check whether the device restarted.';}finally{code='';lock(false);}
  }
  el('log-filter').oninput=draw;el('log-refresh').onclick=refresh;el('log-reboot').onclick=reboot;refresh();
}

// Load Charts only after the original dashboard DOM and all functions are defined.
(function startHVAC() {
  if(location.pathname.toUpperCase()==="/FILES") { startLogManager(); return; }
  const chartLoader = document.createElement('script');
  chartLoader.src = 'https://www.gstatic.com/charts/loader.js';
  let chartReady = false;
  const timer = setTimeout(() => {
    if (!chartReady) hvacBootFailure('Google Charts did not initialize. Local configuration remains available. Reload to retry.');
  }, 20000);
  chartLoader.onerror = () => {
    clearTimeout(timer);
    hvacBootFailure('Google Charts could not be loaded. Local configuration remains available.');
  };
  chartLoader.onload = () => {
    try {
      google.charts.load('current', {packages:['gauge','corechart']});
      google.charts.setOnLoadCallback(() => {
        chartReady = true;
        clearTimeout(timer);
        hvacRoot.style.display = 'block';
        try { loadPage(); hvacBoot.hidden = true; }
        catch (e) { hvacBootFailure('Dashboard initialization failed: ' + e.message); }
      });
    } catch (e) {
      clearTimeout(timer);
      hvacBootFailure('Google Charts initialization failed: ' + e.message);
    }
  };
  document.head.appendChild(chartLoader);
})();
