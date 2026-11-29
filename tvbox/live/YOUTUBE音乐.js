#EXTM3U
#EXTINF:-1 tvg-name="YOUTUBE音乐",YOUTUBE音乐
function getAddress(field) {

    var y = 2;
    var i = 1;
    var cache_on = 1;

    var line = [
'https://pipedapi.kavin.rocks',
'https://pipedapi.r4fo.com',
'https://pipedapi.adminforge.de',
'https://pipedapi.smnz.de',
'https://pipedapi.us.projectsegfau.lt',
'https://pipedapi.astartes.nl',
'https://piapi.ggtyler.dev',
'https://piped-backend.seitan-ayoub.lol',
'https://pipedapi-libre.kavin.rocks',
'https://api.piped.privacydev.net',
'https://api.piped.privacydev.net/',
'https://piped-api.lunar.icu',
]
//    var k = 1;
    var url_0 = field.url;
//    var shorts;
//    var url_next;
//    var y1=y;

    var v = getQueryParameter.call({ url: field.url, key: "v" });
    var ln = getQueryParameter.call({ url: field.url, key: "ln" });

    var headers = { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/113.0.0.0 Safari/537.36 Edg/113.0.1774.50' };

             if (ln=='1') {
                i = 1;
             } else if (ln=='2') {
                i = 2;
             }
    if ( cache_on == 1 ) {
       var cache = getCache.call(url_0+'-'+i);
       if (cache) {
          return JSON.stringify({ url: cache, headers: headers });
       }
    }

    if ( y == 1 || y == 3 ) {
       if ( url_0.match(/streams/) ) {
          url1 = url_0.replace('/m.','/www.').replace(/streams\/\d+/,'streams')+'?app=desktop';
          var object = { url: url1, headers: JSON.stringify(headers) };
          var res = get.call(object);
          if (res.match(/次"\}\}\}/)) {
             var live = res.match(/次"\}\}\},"(.*?)","webPageType"/g);
          } else if (res.match(/views"\}\}\}/)) {
             var live = res.match(/views"\}\}\},"(.*?)","webPageType"/g);
          }

          if (live) {
             var l = live.length;
             if ( url_0.match(/streams\/(.+)/)[1] <= l ) {
                l = l-url_0.match(/streams\/(.+)/)[1];
                live = live[l].match(/v=(.+)/)[1];
                url0 = 'https://m.youtube.com/watch?v='+live;

             } else {
                return JSON.stringify({ error: '該頻道目前無直播！' });
             }
          } else {

          var res1 = res.split( /"viewCountText":\{"runs":\[\{"text":"[0-9,]+"\},\{"text":/ );
             var l = res1.length-1;
             if ( url_0.match(/streams\/(.+)/)[1] <= l ) {
                l = l-url_0.match(/streams\/(.+)/)[1];
                live2 = res1[l+1].match(/watch\?v=(.*?)"/)[1];
                url0 = 'https://m.youtube.com/watch?v='+live2;
             } else {
                return JSON.stringify({ error: '該頻道目前無直播！\n（或因地區限制無法播放，請更換台灣或香港節點！)' });
             }
          }
       }

          if(!url0) {
             url0 = url_0;
          }
          url1 = url0.replace('/m.','/www.')+'?app=desktop';
          var object = { url: url1, headers: JSON.stringify(headers) };
          var res = get.call(object);

          if ( res.match(/hlsManifestUrl":"(.*m3u8)/) ) {

             var url = res.match(/hlsManifestUrl":"(.*m3u8)/)[1];
             var t = url.match(/expire\/(.*?)\//)[1]*1000-Date.now()-1000;
             var field = { name: url_0+'-'+i, value: url, expire: ''+t }
             setCache.call(field);
             return JSON.stringify({ url: url, headers: headers });
          } else if ( url_0.match(/live/) ){
             var v = res.match(/watch\?v=(.*?)"/)[1];
                i = 1;
          } else if ( v=='YvdcZ_jpLXE'||v=='2mCSYvcfhtc' ){
             if (ln=='1') {
                i = 1;
             } else if (ln=='2') {
                i = 2;
             }
          } else if ( v=='uDqQo8a7Xmk' ){
             return JSON.stringify({ error: '本頻道需台灣節點！)' });
          }
    }

    if ( y == 2 || y == 3 ) {
/*       if ( cache_on == 1 ) {
          var url = getCache.call(url_0+'-'+i);
          if (cache) {
             return JSON.stringify({ url: url, headers: headers });
          }
       }
*/
             if (ln=='1') {
                i = 1;
             } else if (ln=='2') {
                i = 2;
             }
//i=2;
       var url0 = line[i-1] + '/streams/'+ v;
       var object = { url: url0, headers: JSON.stringify(headers) };
       var res = get.call(object);

       if ( res.match(/"hls":"(.*?)"/) != null ) {
          url = res.match(/"hls":"(.*?)"/)[1];
 //         while (i=='1'&&(v=='YvdcZ_jpLXE'||v=='2mCSYvcfhtc')&&url.match(/ip\/23.26.221.4/)) {
/*            var url0 = line[i-1] + '/streams/'+ v;
            var object = { url: url0, headers: JSON.stringify(headers) };*/
//            url = res.match(/"hls":"(.*?)"/)[1];
//          
       } else {
//          return JSON.stringify({ error: '請重試！' });

       i=2;
       var url0 = line[i-1] + '/streams/'+ v;
       var object = { url: url0, headers: JSON.stringify(headers) };
       var res = get.call(object);
          url = res.match(/"hls":"(.*?)"/)[1];
       }

       if ( cache_on == 1 && i!='2' && !(( v=='YvdcZ_jpLXE'||v=='2mCSYvcfhtc' )&&url.match(/ip\/23.26.221.4/)) ) {
          var t = url.match(/expire\/(.*?)\//)[1]*1000-Date.now()-1000;
          var field = { name: url_0+'-'+i, value: url, expire: ''+t }
          setCache.call(field);
       }

    }
       return JSON.stringify({ url: url, headers: headers });
 
}
