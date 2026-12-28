/* K6. Contact ages are consumed once by Godot. The single alarm wakes
   the same transport between frames. It never starts an audio source. */
(function () {
  'use strict';
  const began=new Map(), ended=new Map();
  const keys=['KeyD','KeyF','KeyJ','KeyK'];
  function remember(event) {
    let t=event.timeStamp;
    if (t>1e12) t-=performance.timeOrigin||Date.now()-performance.now();
    if (!(t>0)||event.repeat) return;
    const queue=['touchstart','keydown','mousedown'].includes(event.type)?began:ended;
    function keep(id) {
      if (queue.size>=24&&!queue.has(id)) queue.delete(queue.keys().next().value);
      queue.set(id,t);
    }
    if (event.changedTouches) {
      for (const touch of event.changedTouches) keep(touch.identifier);
    } else if (event.type.startsWith('key')) {
      const lane=keys.indexOf(event.code);
      if (lane>=0) keep(-2-lane);
    } else if (event.button===0) keep(-16);
  }
  for (const name of ['touchstart','touchend','touchcancel','keydown','keyup','mousedown','mouseup'])
    addEventListener(name,remember,{capture:true,passive:true});
  window.BlueFeatherInput=Object.freeze({
    age(id,down) {
      const queue=down?began:ended, t=queue.get(id);
      queue.delete(id);
      if (!t) return 0;
      const ms=performance.now()-t;
      return ms>0&&ms<200?ms:0;
    }
  });
  let timer=null, generation=0, firing=false, present=true;
  function cancel() {
    ++generation;
    if (timer!==null) clearTimeout(timer);
    timer=null;
  }
  function clear() { cancel();began.clear();ended.clear(); }
  document.addEventListener('visibilitychange',clear);
  addEventListener('pagehide',()=>{present=false;clear();});
  addEventListener('pageshow',()=>{present=true;clear();});
  addEventListener('blur',clear);
  window.BlueFeatherPulse=Object.freeze({
    cancel,
    arm(ms,callback) {
      cancel();
      if (!present||document.hidden||typeof callback!=='function'||!Number.isFinite(ms)) return false;
      const token=generation;
      timer=setTimeout(()=>{
        if (token!==generation) return;
        timer=null;
        if (firing||!present||document.hidden) return;
        firing=true;
        try { callback(); } finally { firing=false; }
      },Math.max(1,Math.ceil(ms)));
      return true;
    }
  });
})();
'use strict';
(function(){
const find=id=>document.getElementById(id);
const game=find('canvas'), room=find('room'), cover=find('cover'), q=new URLSearchParams(location.search);
const plan={"formats":{"mobile":{"size":62604920,"sha256":"05a5bf50a4cfc7529bae776104c2cd1ee0a38cb7ac9dd7ff6c969203b31ac11e","regions":[["61ee12fd0ec1d6a36a069c9dac074b97704090155ebba7dc0acb3a9da5aba1c1",[[0,0,112],[112,62567504,37416]]],["ab1904eb4c85ace1cc4f0f2bfda06d009b8c57a81587f3726aa8fddf21315348",[[0,112,213600]]],["0df8253083e3acd20b3674e1d7f1a0e677f940bcbd3318c936d7605483ef0901",[[0,213712,4194304]]],["1c5d2cc1a720dc63a020f4197a5eeef74a4a8d676c29d7c3929a5e3697e6d490",[[0,4408016,1604416],[1604416,6879584,1013456]]],["542ef048bc8c311bda1533f07f65e7a6dbcd8e207b270260cd7fe86393511e48",[[0,7893040,4194304]]],["8b2a40606200e92c3d0e5808845f51e39e13181d0f19c9bf841a7b651662460b",[[0,12087344,2751872],[2751872,15395456,39120],[2751872,25157248,39120],[2790992,16122816,85568],[2790992,26039248,85568]]],["e613e7f31da732e54e975ef31a5b4b78fb3a095735350d734b205727fda48d29",[[0,16208384,2607808]]],["ed5c1feb5cb728dd38bbd89ac41eb2ffb41d4ddffa92eb73fc8d58453d59cf8a",[[0,18816192,4194304]]],["43b684a33d3af2aa35301f26d1d1b8580490aa8632c47a252ebf1efec369e9c9",[[0,23010496,1585824],[1585824,26124816,2567680]]],["1d37d672e9a9d51ac6f90fc012ccecd34115e5b6a17dec8c0da77bf538bbabc1",[[0,28692496,3255344]]],["df2bf4915fda767268c33b49b012d423f331ef5018c7063846e15ac7cb7d7eeb",[[0,31947840,3777120]]],["e790efd5481ef8273d9a244dfba6541ab4d1c9831a4a192246811d0affe05c92",[[0,35724960,3964992]]],["1c0e776b999faf58a7c9c3c4777f0d9cab6e4c357b129d04d63f3da38e3fc5f8",[[0,39689952,4187616]]],["282d874e66320eec15ebb96ccfc81660ae0814cbd1fd51ef70a6f27134f81162",[[0,43877568,4173648]]],["10d49cbaad8caa56fca325953af6a0e99a01cb7e4b7e79786cddcfa49d1153ac",[[0,48051216,489360],[489360,48542416,3542688]]],["096e79f1ea4cb24de3f689ca68bf88ceb381348912849c36959c381463c5e6b8",[[0,52085104,3611712]]],["91ebab93e1592918eea753415250455d73336c1f2299aee39dcff943e173d1e6",[[0,55696816,3897424]]],["23896ddf49168793bafb777022d31edcef380f94e53263f9791039250830e15c",[[0,6012432,867152],[867152,14839216,556240],[1423392,15434576,688240],[2111632,24596320,560928],[2672560,25196368,842880]]],["184c51e2552a2558ad4b7d90f8f4b9f800e0b287e847a020b9fcb8a03cd60409",[[0,48540576,1840],[1840,59594240,2973264]]]],"packed":57466281},"light_mobile":{"size":3397984,"sha256":"adba20f1ca604ff900ecd377533ad4b1b1b43b18c5b7f5c70884e801e98e7eb6","regions":[["2470ba404bc7e1f62ba06ad3dc675bbc157dda12ed3069396834386d07fe6936",[[0,0,112]]],["c1e6635192fa32d62d50c81767ca238acd4bb45f24bc72b437fba60a4f9d0ba4",[[0,112,1048576]]],["e7c321ea9c521ff095eecdb57b700f381dc1feed576a9b35a5a7137302da18ea",[[0,1048688,1048576]]],["2bb12f50d085fbedec9a0da2e59ed2604a38a9af2ddb97e488b2034a6abbc84c",[[0,2097264,1048576]]],["7918288282af1e5f71778d3a0943914383bdb12d284f9f20cbd88474a1dc398a",[[0,3145840,252144]]]],"packed":3398772},"hall":{"size":7741296,"sha256":"7cea4c8656c7c6ad41a0d93c11fc2388ab83e19f5f5f28e2df6befa1eda224ff","regions":[["78c0067f6d84e00bf5226f1549cadf4918467b300048574461de5745644101cd",[[0,0,112]]],["ab0cbfcc955e7fd23fb40a3023ada9bde53d9c9d1afe3536f2c17ebe9258b66e",[[0,112,1048576]]],["da05b3d20b60c2f78cf52234ce2ec2a1e01d1952957a722aabc4193f8e2da083",[[0,1048688,1048576]]],["5acc23756ee2d0751d02b5f7b9606e568fb5529de66af77d0fccc649eeb4e165",[[0,2097264,864704]]],["344db69b66b91f94a8350d31e0ddd021a83743b8e11c04afdbc1ccb1fdae3ca6",[[0,2961968,1048576]]],["3e6d4fa55ca9f7517dd4cd6fffaf932cb09cc09c8b36c675182e7ed659e061b3",[[0,4010544,323120]]],["6cb22d069d80517d72c1036da7b5c839aa0a42187cdc2a9eb3b7a69d9b939571",[[0,4333664,1048576]]],["b1430399a774afb486e9b00e87f5373a7e360b37b87b07d7dee7b31b6a696f0a",[[0,5382240,358320]]],["89faa54c16292baf926e365c22e239d427db5b407316f52d245204c9e78216aa",[[0,5740560,1048576]]],["b72e17e1644f76470f8fa485b273de766882982f920216a04610b5f460bee4f9",[[0,6789136,952160]]]],"packed":6877736},"winds":{"size":9348212,"sha256":"9d9bcb933debe17ccc096bc689508c91d15cfa4ed3d69ae1229f0dd80ddb0f0f","regions":[["f5d308eb9effccfd22ee25d00ca7e561e1889a7e0356ce674d7a9a819a1e8a35",[[0,0,706224]]],["10c46d19502d99d384f8066e2128ad01661a68ca934ebc5ee61c941b18365109",[[0,706224,746496]]],["eda5977406b1898e681cedca7cda87c91489e7e2b4cb9b121eef2d4db074a7f6",[[0,1452720,1042576]]],["19f1c76ae7ff080f8f6a95adeadb78e813316dc968ea59570df4486d12b8d96f",[[0,2495296,717280]]],["914a7f9faa3e8ef6f9398a4ff6ef511cf72b29d86503031aec65c43840cf047e",[[0,3212576,741184]]],["4f520b91d9e121d1cb853e05e5a2d43c142b20fe088ef9c7184d7c8d40bd5e8c",[[0,3953760,710416]]],["f7727f0ba4c914565e1ca72a1c2b88aedd571e8a1e856b9de4154b235723e050",[[0,4664176,724528]]],["6fcbcae15f067a8813a5697229f5601e08ddd181696c740375a11efb76610a24",[[0,5388704,713936]]],["5bacf190cd5325b7ffd112c898f1f5ed5c354d6e55a29a9d82f2d4bfdab83933",[[0,6102640,740400]]],["2e870b4c2d222e7c606cf14a8b7968b34729f36e2c57a2836b465302546970b2",[[0,6843040,1043536]]],["7911c827f689e8f81d4f1b6b7bbadeacf68ac398ad0ee7764dc8e3a207f858da",[[0,7886576,686768]]],["464ba8ac8ad3ca87bc4e497adf4b282424edec56bf7fba96a801b43326846283",[[0,8573344,774868]]]],"packed":7969493},"desktop":{"size":67331756,"sha256":"0da44fec2ce7463f9c911fbc086d251388a4294404ccb0c36fcb8e48a25c9837","regions":[["ab1904eb4c85ace1cc4f0f2bfda06d009b8c57a81587f3726aa8fddf21315348",[[0,112,213600]]],["0df8253083e3acd20b3674e1d7f1a0e677f940bcbd3318c936d7605483ef0901",[[0,213712,4194304]]],["1c5d2cc1a720dc63a020f4197a5eeef74a4a8d676c29d7c3929a5e3697e6d490",[[0,4408016,1604416],[1604416,6879584,1013456]]],["542ef048bc8c311bda1533f07f65e7a6dbcd8e207b270260cd7fe86393511e48",[[0,7893040,4194304]]],["8b2a40606200e92c3d0e5808845f51e39e13181d0f19c9bf841a7b651662460b",[[0,12087344,2751872],[2751872,15395456,39120],[2751872,25157248,39120],[2790992,16122816,85568],[2790992,26039248,85568]]],["e613e7f31da732e54e975ef31a5b4b78fb3a095735350d734b205727fda48d29",[[0,16208384,2607808]]],["ed5c1feb5cb728dd38bbd89ac41eb2ffb41d4ddffa92eb73fc8d58453d59cf8a",[[0,18816192,4194304]]],["43b684a33d3af2aa35301f26d1d1b8580490aa8632c47a252ebf1efec369e9c9",[[0,23010496,1585824],[1585824,26124816,2567680]]],["1d37d672e9a9d51ac6f90fc012ccecd34115e5b6a17dec8c0da77bf538bbabc1",[[0,28692496,3255344]]],["df2bf4915fda767268c33b49b012d423f331ef5018c7063846e15ac7cb7d7eeb",[[0,31947840,3777120]]],["e790efd5481ef8273d9a244dfba6541ab4d1c9831a4a192246811d0affe05c92",[[0,35724960,3964992]]],["1c0e776b999faf58a7c9c3c4777f0d9cab6e4c357b129d04d63f3da38e3fc5f8",[[0,39689952,4187616]]],["282d874e66320eec15ebb96ccfc81660ae0814cbd1fd51ef70a6f27134f81162",[[0,43877568,4173648]]],["10d49cbaad8caa56fca325953af6a0e99a01cb7e4b7e79786cddcfa49d1153ac",[[0,48051216,489360],[489360,48542416,3542688]]],["096e79f1ea4cb24de3f689ca68bf88ceb381348912849c36959c381463c5e6b8",[[0,52085104,3611712]]],["91ebab93e1592918eea753415250455d73336c1f2299aee39dcff943e173d1e6",[[0,55696816,3897424]]],["23896ddf49168793bafb777022d31edcef380f94e53263f9791039250830e15c",[[0,6012432,867152],[867152,14839216,556240],[1423392,15434576,688240],[2111632,24596320,560928],[2672560,25196368,842880]]],["c75af5ad115097311cbced3ebdc1b8b295e655e7d63ebf310690bfe118c770be",[[0,0,112],[112,67294336,37420]]],["a22138232eaa8f1c604d7ff9cf82686ebcc35214e89b8f0edd7b005aafbb0daa",[[0,48540576,1840]]],["09c83da9924dad1eedbaae418a014e377157ee8072c78234da2bc933ea32b5ed",[[0,59594240,4194304]]],["4ace59eb6bf96c3db5059857ff7018699fc7b79613aa7a3adce24d680e441a57",[[0,63788544,3505792]]]],"packed":62194720},"light_desktop":{"size":7874528,"sha256":"04d10301cdd254619c00f0eeac923b1e0f2867e3b9f26738c3ba00b6c15f9d20","regions":[["ad526cd81ea985a3246d39642754b352590bad94780915f30d0a8d349e5a7c5e",[[0,0,112]]],["38c65f424477d0e8954fa1cd77d306a22ead4622ec5d793e53562926b5c0f91f",[[0,112,1048576]]],["212f808196fc55bd56438fe2f37fb166acca6a6e552310cc8b6acb9535efd858",[[0,1048688,1048576]]],["577a66dc5fb88be878eb24968fb6c3224d2827a5e6f11873174cc5a91c720212",[[0,2097264,1048576]]],["9c498cdc065e8a70ba0b6a19b34ab3b9bfc726a68b0ee4c47403300628696457",[[0,3145840,1048576]]],["a18495dd0566c15b5042d8710b23edf3a88a376c467dace397b7ef55153cc927",[[0,4194416,1048576]]],["d9504a649a214444c9f25050e18bdb74c6af3d6d5ae5524cc00a7dc9c818b259",[[0,5242992,1048576]]],["d60f1f1bc87706706106ed12ac957aedfd5160597c6dab6cfd630ea704dacef8",[[0,6291568,1048576]]],["3ca952cfbf1665ec370e83fa576aa37a65c16ec5f06009d75a4a4d75e80dca38",[[0,7340144,534384]]]],"packed":7876027},"mobile_mip":{"size":60642600,"sha256":"b81a36eb41d3de39c477255ff9191ab95853de38c453f7b1c044814b1eccae20","regions":[["ab1904eb4c85ace1cc4f0f2bfda06d009b8c57a81587f3726aa8fddf21315348",[[0,112,213600]]],["0df8253083e3acd20b3674e1d7f1a0e677f940bcbd3318c936d7605483ef0901",[[0,213712,4194304]]],["1c5d2cc1a720dc63a020f4197a5eeef74a4a8d676c29d7c3929a5e3697e6d490",[[0,4408016,1604416],[1604416,6406064,1013456]]],["542ef048bc8c311bda1533f07f65e7a6dbcd8e207b270260cd7fe86393511e48",[[0,7419520,4194304]]],["8b2a40606200e92c3d0e5808845f51e39e13181d0f19c9bf841a7b651662460b",[[0,11613824,2751872],[2751872,14614656,39120],[2751872,23655328,39120],[2790992,14933040,85568],[2790992,24076928,85568]]],["e613e7f31da732e54e975ef31a5b4b78fb3a095735350d734b205727fda48d29",[[0,15018608,2607808]]],["ed5c1feb5cb728dd38bbd89ac41eb2ffb41d4ddffa92eb73fc8d58453d59cf8a",[[0,17626416,4194304]]],["43b684a33d3af2aa35301f26d1d1b8580490aa8632c47a252ebf1efec369e9c9",[[0,21820720,1585824],[1585824,24162496,2567680]]],["1d37d672e9a9d51ac6f90fc012ccecd34115e5b6a17dec8c0da77bf538bbabc1",[[0,26730176,3255344]]],["df2bf4915fda767268c33b49b012d423f331ef5018c7063846e15ac7cb7d7eeb",[[0,29985520,3777120]]],["e790efd5481ef8273d9a244dfba6541ab4d1c9831a4a192246811d0affe05c92",[[0,33762640,3964992]]],["1c0e776b999faf58a7c9c3c4777f0d9cab6e4c357b129d04d63f3da38e3fc5f8",[[0,37727632,4187616]]],["282d874e66320eec15ebb96ccfc81660ae0814cbd1fd51ef70a6f27134f81162",[[0,41915248,4173648]]],["10d49cbaad8caa56fca325953af6a0e99a01cb7e4b7e79786cddcfa49d1153ac",[[0,46088896,489360],[489360,46580096,3542688]]],["096e79f1ea4cb24de3f689ca68bf88ceb381348912849c36959c381463c5e6b8",[[0,50122784,3611712]]],["91ebab93e1592918eea753415250455d73336c1f2299aee39dcff943e173d1e6",[[0,53734496,3897424]]],["184c51e2552a2558ad4b7d90f8f4b9f800e0b287e847a020b9fcb8a03cd60409",[[0,46578256,1840],[1840,57631920,2973264]]],["4148b97384d515dcfbfc0809d1a231a757b1adc7d16e2d6cb812dd6e36372d28",[[0,0,112],[112,60605184,37416]]],["480d6be32a4d113039021a9303babc70dd98c1579a4101ac069e823fa74e859b",[[0,6012432,393632],[393632,14365696,248960],[642592,14653776,279264],[921856,23406544,248784],[1170640,23694448,382480]]]],"packed":55506158},"desktop_mip":{"size":65369436,"sha256":"6e597c453df8d1d03a88802e9098c21a34f961e9739e85a3e8f655d64617e1ea","regions":[["ab1904eb4c85ace1cc4f0f2bfda06d009b8c57a81587f3726aa8fddf21315348",[[0,112,213600]]],["0df8253083e3acd20b3674e1d7f1a0e677f940bcbd3318c936d7605483ef0901",[[0,213712,4194304]]],["1c5d2cc1a720dc63a020f4197a5eeef74a4a8d676c29d7c3929a5e3697e6d490",[[0,4408016,1604416],[1604416,6406064,1013456]]],["542ef048bc8c311bda1533f07f65e7a6dbcd8e207b270260cd7fe86393511e48",[[0,7419520,4194304]]],["8b2a40606200e92c3d0e5808845f51e39e13181d0f19c9bf841a7b651662460b",[[0,11613824,2751872],[2751872,14614656,39120],[2751872,23655328,39120],[2790992,14933040,85568],[2790992,24076928,85568]]],["e613e7f31da732e54e975ef31a5b4b78fb3a095735350d734b205727fda48d29",[[0,15018608,2607808]]],["ed5c1feb5cb728dd38bbd89ac41eb2ffb41d4ddffa92eb73fc8d58453d59cf8a",[[0,17626416,4194304]]],["43b684a33d3af2aa35301f26d1d1b8580490aa8632c47a252ebf1efec369e9c9",[[0,21820720,1585824],[1585824,24162496,2567680]]],["1d37d672e9a9d51ac6f90fc012ccecd34115e5b6a17dec8c0da77bf538bbabc1",[[0,26730176,3255344]]],["df2bf4915fda767268c33b49b012d423f331ef5018c7063846e15ac7cb7d7eeb",[[0,29985520,3777120]]],["e790efd5481ef8273d9a244dfba6541ab4d1c9831a4a192246811d0affe05c92",[[0,33762640,3964992]]],["1c0e776b999faf58a7c9c3c4777f0d9cab6e4c357b129d04d63f3da38e3fc5f8",[[0,37727632,4187616]]],["282d874e66320eec15ebb96ccfc81660ae0814cbd1fd51ef70a6f27134f81162",[[0,41915248,4173648]]],["10d49cbaad8caa56fca325953af6a0e99a01cb7e4b7e79786cddcfa49d1153ac",[[0,46088896,489360],[489360,46580096,3542688]]],["096e79f1ea4cb24de3f689ca68bf88ceb381348912849c36959c381463c5e6b8",[[0,50122784,3611712]]],["91ebab93e1592918eea753415250455d73336c1f2299aee39dcff943e173d1e6",[[0,53734496,3897424]]],["a22138232eaa8f1c604d7ff9cf82686ebcc35214e89b8f0edd7b005aafbb0daa",[[0,46578256,1840]]],["09c83da9924dad1eedbaae418a014e377157ee8072c78234da2bc933ea32b5ed",[[0,57631920,4194304]]],["4ace59eb6bf96c3db5059857ff7018699fc7b79613aa7a3adce24d680e441a57",[[0,61826224,3505792]]],["480d6be32a4d113039021a9303babc70dd98c1579a4101ac069e823fa74e859b",[[0,6012432,393632],[393632,14365696,248960],[642592,14653776,279264],[921856,23406544,248784],[1170640,23694448,382480]]],["29ac223e51ec6ebdae00924cd01e08500dacc16aa313c96951cbd340cdeaeb91",[[0,0,112],[112,65332016,37420]]]],"packed":60234596},"engine":{"size":39514754,"sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","regions":[["9f16eedde94d438fcec07e4f108f8be3b8e59a6987d3631b0955384062da0387",[[0,0,4194304]]],["b5585ae6b2400b19bab95eec124b2812b0a55e8db988cdddd423dd49a63ce093",[[0,4194304,4194304]]],["a3101966d2014efa72da5ea9f034900ffe9afda3f6b93f3403c168ef42ecf8c5",[[0,8388608,4194304]]],["a63bad15bd2b566c28d04be29176ddda96f92372d4ba8607ae7dc3482f8f9a81",[[0,12582912,4194304]]],["e7617acaf89dbafc23b1216219f47b2901cd408899998a7980982bf179612c63",[[0,16777216,4194304]]],["464d7d4de7ba04e4ca38193f307f440aac3103f7e0921e1161faa3e75b7a9336",[[0,20971520,4194304]]],["27fbbaa32f79d877431f9e261024e8d2ac1199d3db67e9f40bd86b2a3bfb9f62",[[0,25165824,4194304]]],["1dcfe016a821f4ece6152daf6ddd787ecb63901977706db2391b5a973018ba76",[[0,29360128,4194304]]],["8bc995bfecd22b919e4b6ae6af575d6d8269e22f8a9d7d7068fdc6e043b9f4b5",[[0,33554432,4194304]]],["d96282de2360d67e3fe8c119e1008f3b6cb6cf0743b99dc2bd8cf99e59eb5c8a",[[0,37748736,1766018]]]],"packed":10120621}},"parts":{"61ee12fd0ec1d6a36a069c9dac074b97704090155ebba7dc0acb3a9da5aba1c1":["data/186e0bfe4cc582461e274b4e744471.bin",19093,37528,"186e0bfe4cc582461e274b4e744471b57d049d7bbdb6727f950160de419d4a60"],"ab1904eb4c85ace1cc4f0f2bfda06d009b8c57a81587f3726aa8fddf21315348":["data/e2749c5bffffff255a2d8317699a0f.bin",210733,213600,"e2749c5bffffff255a2d8317699a0f7de12e4c3cb5f1fcaec171db128fa24b56"],"0df8253083e3acd20b3674e1d7f1a0e677f940bcbd3318c936d7605483ef0901":["data/4de4f814085d0f22dbef6c00f3d07b.bin",4034400,4194304,"4de4f814085d0f22dbef6c00f3d07bfeb8bbb72abcf63b48e99d468bdc48268f"],"1c5d2cc1a720dc63a020f4197a5eeef74a4a8d676c29d7c3929a5e3697e6d490":["data/b36117b961c863b142cd2b1d0fd55a.bin",2568556,2617872,"b36117b961c863b142cd2b1d0fd55ad36627a6184135e9beb5a3a2846ecd62ca"],"542ef048bc8c311bda1533f07f65e7a6dbcd8e207b270260cd7fe86393511e48":["data/c3d307ea4f6a9b869f7e818b754c1a.bin",4047285,4194304,"c3d307ea4f6a9b869f7e818b754c1ac41e58c76aac8ea3c8e21e6028f86ecf0d"],"8b2a40606200e92c3d0e5808845f51e39e13181d0f19c9bf841a7b651662460b":["data/89b99908797ef99377c2335e72756b.bin",2788798,2876560,"89b99908797ef99377c2335e72756bf6f758eb01e3d5d55c0228e7d36624b60f"],"e613e7f31da732e54e975ef31a5b4b78fb3a095735350d734b205727fda48d29":["data/b4212501955e053339e68781faf149.bin",2587340,2607808,"b4212501955e053339e68781faf149b3bd3179971464ed27758268e211b87b66"],"ed5c1feb5cb728dd38bbd89ac41eb2ffb41d4ddffa92eb73fc8d58453d59cf8a":["data/e5a691b51b3eff6439a1f679cfb475.bin",4051805,4194304,"e5a691b51b3eff6439a1f679cfb475c6044de812ba33c43a3ed967698e666173"],"43b684a33d3af2aa35301f26d1d1b8580490aa8632c47a252ebf1efec369e9c9":["data/75167b563f401289f1753870bdf1c5.bin",3972456,4153504,"75167b563f401289f1753870bdf1c5a6d4e0d8dfa3356906fb3a5d8e2464dc0f"],"1d37d672e9a9d51ac6f90fc012ccecd34115e5b6a17dec8c0da77bf538bbabc1":["data/a1e0c18b6252de26da6aa84d5a6e46.bin",2685037,3255344,"a1e0c18b6252de26da6aa84d5a6e46b69620de7b9efbfd70c7f3f9a48071b68c"],"df2bf4915fda767268c33b49b012d423f331ef5018c7063846e15ac7cb7d7eeb":["data/ba17b2f5236f64bdb69c1d89b7e205.bin",3667966,3777120,"ba17b2f5236f64bdb69c1d89b7e205645f7cbac0c1dc6c2f55d53496564c1d2c"],"e790efd5481ef8273d9a244dfba6541ab4d1c9831a4a192246811d0affe05c92":["data/e7c8469051fd1a0a722ddc39b4b867.bin",3765481,3964992,"e7c8469051fd1a0a722ddc39b4b8679feef01137cac7da36bcc36b15f2f86379"],"1c0e776b999faf58a7c9c3c4777f0d9cab6e4c357b129d04d63f3da38e3fc5f8":["data/e2a13d7c41738707ea33654f534fe9.bin",4041260,4187616,"e2a13d7c41738707ea33654f534fe91a88826cbf82c5a18169da87f753725788"],"282d874e66320eec15ebb96ccfc81660ae0814cbd1fd51ef70a6f27134f81162":["data/497c02dd69d10ceb1af2843f126ad7.bin",3981583,4173648,"497c02dd69d10ceb1af2843f126ad79ddad60a6dfa8bd03fa21d9841e0f572ec"],"10d49cbaad8caa56fca325953af6a0e99a01cb7e4b7e79786cddcfa49d1153ac":["data/66016c51b721843aa4eacb403a37fd.bin",3931226,4032048,"66016c51b721843aa4eacb403a37fd428852f41f604570dd843b1d751479d731"],"096e79f1ea4cb24de3f689ca68bf88ceb381348912849c36959c381463c5e6b8":["data/75b43c9415f4402a05d4b2850be6ec.bin",2747079,3611712,"75b43c9415f4402a05d4b2850be6ecf656456215fe7127698ea71a50c535eb28"],"91ebab93e1592918eea753415250455d73336c1f2299aee39dcff943e173d1e6":["data/cf303b0855b4b58e97dd6af355b8a9.bin",1896715,3897424,"cf303b0855b4b58e97dd6af355b8a9f280d3a27fb6eef6437199574a56cd3ab8"],"23896ddf49168793bafb777022d31edcef380f94e53263f9791039250830e15c":["data/3fc9de7e2184e11d76939188728fad.bin",3494690,3515440,"3fc9de7e2184e11d76939188728fadab9ca9eab5d4714c6cb328485e532986a9"],"184c51e2552a2558ad4b7d90f8f4b9f800e0b287e847a020b9fcb8a03cd60409":["data/97025f229e83bfa509be632d2f5f0e.bin",2974778,2975104,"97025f229e83bfa509be632d2f5f0ee1a160e5cf33c5bf964907ebfb844a3f92"],"2470ba404bc7e1f62ba06ad3dc675bbc157dda12ed3069396834386d07fe6936":["data/f9fbee534cdc5603aed419a1d1dce5.bin",44,112,"f9fbee534cdc5603aed419a1d1dce592820b96fcbda26096f9d8783e1b1a5b9e"],"c1e6635192fa32d62d50c81767ca238acd4bb45f24bc72b437fba60a4f9d0ba4":["data/5efb336e02c9e68d4ec6c27fb9df3b.bin",1048845,1048576,"5efb336e02c9e68d4ec6c27fb9df3b3639335989c5a42ebe3f5e51174ad8925e"],"e7c321ea9c521ff095eecdb57b700f381dc1feed576a9b35a5a7137302da18ea":["data/a1951759ee18002059c89304d0562a.bin",1048799,1048576,"a1951759ee18002059c89304d0562acbb1682a72f92c16509b435977f353c7e0"],"2bb12f50d085fbedec9a0da2e59ed2604a38a9af2ddb97e488b2034a6abbc84c":["data/f94272801f52c7fd315a1417e5accd.bin",1048842,1048576,"f94272801f52c7fd315a1417e5accd59b48fa457fb47f79b021748fa7b02ea8f"],"7918288282af1e5f71778d3a0943914383bdb12d284f9f20cbd88474a1dc398a":["data/937c3d72b91e4f17653665591e87e4.bin",252242,252144,"937c3d72b91e4f17653665591e87e4650e1a23e635d2094cc7a98047e2f3570a"],"78c0067f6d84e00bf5226f1549cadf4918467b300048574461de5745644101cd":["data/be852ae0339c6963124ff21e6aabad.bin",44,112,"be852ae0339c6963124ff21e6aabadf03488017d159816588a6cacf89cf6f50d"],"ab0cbfcc955e7fd23fb40a3023ada9bde53d9c9d1afe3536f2c17ebe9258b66e":["data/a3d7ea8ea24b4126a43068d98ee073.bin",1023580,1048576,"a3d7ea8ea24b4126a43068d98ee073b4c3ee9d80a43287ce374b66bdfafa081f"],"da05b3d20b60c2f78cf52234ce2ec2a1e01d1952957a722aabc4193f8e2da083":["data/61ba00029cc2f21108935dc5c8b93f.bin",1015223,1048576,"61ba00029cc2f21108935dc5c8b93fd8e38d720f7d4d860b11f85e2d149f7490"],"5acc23756ee2d0751d02b5f7b9606e568fb5529de66af77d0fccc649eeb4e165":["data/d9c23113c6d35fb905528069390603.bin",849036,864704,"d9c23113c6d35fb9055280693906037ba3c95c7dd96395ae052589b488a40885"],"344db69b66b91f94a8350d31e0ddd021a83743b8e11c04afdbc1ccb1fdae3ca6":["data/9864b9168d448ccef167371e06603a.bin",1040473,1048576,"9864b9168d448ccef167371e06603a50587e17393da9ec4d87b4fc7ea95b18c8"],"3e6d4fa55ca9f7517dd4cd6fffaf932cb09cc09c8b36c675182e7ed659e061b3":["data/06b20f41a58ee93fe931e4e168c377.bin",318953,323120,"06b20f41a58ee93fe931e4e168c3777f2cfc74407cf3dfe1c62c9235ba4a16a2"],"6cb22d069d80517d72c1036da7b5c839aa0a42187cdc2a9eb3b7a69d9b939571":["data/0f2a8438a87da93f3e38e2d2f62c69.bin",1048712,1048576,"0f2a8438a87da93f3e38e2d2f62c695790a2fbd151d369d9000731c0ddd4fbc6"],"b1430399a774afb486e9b00e87f5373a7e360b37b87b07d7dee7b31b6a696f0a":["data/f1a1151340eda293297a7044735d3f.bin",348302,358320,"f1a1151340eda293297a7044735d3f2a70092f97fa1ccc9878e309e9d07ed0c2"],"89faa54c16292baf926e365c22e239d427db5b407316f52d245204c9e78216aa":["data/beee450cda940fb8a626a2f2e263c4.bin",664742,1048576,"beee450cda940fb8a626a2f2e263c41d665ce2f91a428dfea0c1ed194a886b8d"],"b72e17e1644f76470f8fa485b273de766882982f920216a04610b5f460bee4f9":["data/c66fc3a4cc7682c3d202c31ba161e2.bin",568671,952160,"c66fc3a4cc7682c3d202c31ba161e2bc65f18b191e26c7180fcd3edb34cde250"],"f5d308eb9effccfd22ee25d00ca7e561e1889a7e0356ce674d7a9a819a1e8a35":["data/92dd75f729a8f1ccdb3fda1814f77d.bin",600710,706224,"92dd75f729a8f1ccdb3fda1814f77d360eeebb8773fdf8344fb5ea077f54f801"],"10c46d19502d99d384f8066e2128ad01661a68ca934ebc5ee61c941b18365109":["data/12865e4b95fa90bbb33758734f8e03.bin",638564,746496,"12865e4b95fa90bbb33758734f8e03c6b57dbb7fd3ee97f5133cd44b312d1e78"],"eda5977406b1898e681cedca7cda87c91489e7e2b4cb9b121eef2d4db074a7f6":["data/e7a16e85fbecac569997c10ace7f36.bin",873593,1042576,"e7a16e85fbecac569997c10ace7f36cb07b05dc1e68bf20f2d1d926f312ac729"],"19f1c76ae7ff080f8f6a95adeadb78e813316dc968ea59570df4486d12b8d96f":["data/a7e22595d55ee9ad309f4b79b6343c.bin",608337,717280,"a7e22595d55ee9ad309f4b79b6343c2073020bb24d0703f20de21d511c93fb9b"],"914a7f9faa3e8ef6f9398a4ff6ef511cf72b29d86503031aec65c43840cf047e":["data/04a3285b5fc1dd12d039d6cdc8eb74.bin",629921,741184,"04a3285b5fc1dd12d039d6cdc8eb7427830482ee7e5ea7da46d3ecb3e44bf5f9"],"4f520b91d9e121d1cb853e05e5a2d43c142b20fe088ef9c7184d7c8d40bd5e8c":["data/a0220dcb0ce63b4b095efdaa6c7c92.bin",602691,710416,"a0220dcb0ce63b4b095efdaa6c7c92bbd3a33844fc7a552385373fe90b53ab5f"],"f7727f0ba4c914565e1ca72a1c2b88aedd571e8a1e856b9de4154b235723e050":["data/9fa5d8f5ea5a9fd9cf30e2425b439b.bin",613246,724528,"9fa5d8f5ea5a9fd9cf30e2425b439b2075a492440f96f59e5e77506f1e233651"],"6fcbcae15f067a8813a5697229f5601e08ddd181696c740375a11efb76610a24":["data/5054578b8919c85a2f0c4deba4109c.bin",617801,713936,"5054578b8919c85a2f0c4deba4109cecc491effb1db74b301ca6203e5c88d4ed"],"5bacf190cd5325b7ffd112c898f1f5ed5c354d6e55a29a9d82f2d4bfdab83933":["data/732d53a4c4680077ba0c1c33dbc943.bin",638875,740400,"732d53a4c4680077ba0c1c33dbc9434cec53b3f2d57fa3716cc860e92b437f01"],"2e870b4c2d222e7c606cf14a8b7968b34729f36e2c57a2836b465302546970b2":["data/788c58bab8472c4483b6ffe78c7cc9.bin",899534,1043536,"788c58bab8472c4483b6ffe78c7cc9f2a1fa1893ce1bbdf305caab7738ee9fc0"],"7911c827f689e8f81d4f1b6b7bbadeacf68ac398ad0ee7764dc8e3a207f858da":["data/31daefa65e5c633ad10172e9c669b1.bin",582833,686768,"31daefa65e5c633ad10172e9c669b1e920245f0a5c4d596d51d767dac71d4d50"],"464ba8ac8ad3ca87bc4e497adf4b282424edec56bf7fba96a801b43326846283":["data/7273156587a19d15d0c8fddd4dcf76.bin",663388,774868,"7273156587a19d15d0c8fddd4dcf76fdd2cd46ad0939a38a5676e80cb4bb3a56"],"c75af5ad115097311cbced3ebdc1b8b295e655e7d63ebf310690bfe118c770be":["data/42f8f0b239ddd54bd0c983382a075e.bin",19096,37532,"42f8f0b239ddd54bd0c983382a075eb76d8ecd44cffb6c931c9fce8cdd3825e8"],"a22138232eaa8f1c604d7ff9cf82686ebcc35214e89b8f0edd7b005aafbb0daa":["data/1570fe7d3fbc8abd18045cee6e87d5.bin",732,1840,"1570fe7d3fbc8abd18045cee6e87d557bf207d99a04a494bc2fab6e57dcc1539"],"09c83da9924dad1eedbaae418a014e377157ee8072c78234da2bc933ea32b5ed":["data/57a6f418e6ea3138d69340c708f675.bin",4195602,4194304,"57a6f418e6ea3138d69340c708f6753092555933780a6719a512a92541ddfeab"],"4ace59eb6bf96c3db5059857ff7018699fc7b79613aa7a3adce24d680e441a57":["data/445c2203ddcffc53d7337b51406f80.bin",3506880,3505792,"445c2203ddcffc53d7337b51406f80167920cbf2b5dd78b18508b132c2cab1a1"],"ad526cd81ea985a3246d39642754b352590bad94780915f30d0a8d349e5a7c5e":["data/8598840e9d211e9706c1354bb047c9.bin",44,112,"8598840e9d211e9706c1354bb047c97d0804e6a0c091907e3f28cc0c12a1e035"],"38c65f424477d0e8954fa1cd77d306a22ead4622ec5d793e53562926b5c0f91f":["data/dbf9673439958d39eaaeb2a54df4be.bin",1048880,1048576,"dbf9673439958d39eaaeb2a54df4be7e9541fb6dcb270f5ac36e8ddc8e121c80"],"212f808196fc55bd56438fe2f37fb166acca6a6e552310cc8b6acb9535efd858":["data/dde5b5fa758427a771697ec0ab2201.bin",1048723,1048576,"dde5b5fa758427a771697ec0ab2201c9b619de949a8147ed8c6080588920ca06"],"577a66dc5fb88be878eb24968fb6c3224d2827a5e6f11873174cc5a91c720212":["data/055d194b54c82d94be3f2ce8a4cecd.bin",1048783,1048576,"055d194b54c82d94be3f2ce8a4cecd3afc6e5729df58650c821e1c6ff4968a85"],"9c498cdc065e8a70ba0b6a19b34ab3b9bfc726a68b0ee4c47403300628696457":["data/70bd0b86e7c450a145dda5a6838a66.bin",1048857,1048576,"70bd0b86e7c450a145dda5a6838a66ea4fb0ca555187fdaa956a577d0fd18a95"],"a18495dd0566c15b5042d8710b23edf3a88a376c467dace397b7ef55153cc927":["data/08a378904c5176c746f5ecdc506c6a.bin",1048775,1048576,"08a378904c5176c746f5ecdc506c6a7265a6f20b20873c3f2e3f6dcdd26ea3c5"],"d9504a649a214444c9f25050e18bdb74c6af3d6d5ae5524cc00a7dc9c818b259":["data/eeb40a23d110eda8599237cb870eea.bin",1048784,1048576,"eeb40a23d110eda8599237cb870eeab3282477c971c9ec233e4e45f48c9dd22b"],"d60f1f1bc87706706106ed12ac957aedfd5160597c6dab6cfd630ea704dacef8":["data/6bc0483ed96c95599e0ec72d123f9d.bin",1048614,1048576,"6bc0483ed96c95599e0ec72d123f9d7650f7e3f67c772335fc99df1d73653148"],"3ca952cfbf1665ec370e83fa576aa37a65c16ec5f06009d75a4a4d75e80dca38":["data/1aab49cdd498cdb927946ba11370f8.bin",534567,534384,"1aab49cdd498cdb927946ba11370f80e43e1526169340fa774a2fc9e3bfa2f90"],"4148b97384d515dcfbfc0809d1a231a757b1adc7d16e2d6cb812dd6e36372d28":["data/7aadaceec8fac68e18e2d9790ccb89.bin",19080,37528,"7aadaceec8fac68e18e2d9790ccb8951c6529cf4881af7077a66ab0c1d0dbc86"],"480d6be32a4d113039021a9303babc70dd98c1579a4101ac069e823fa74e859b":["data/86eed14a143a58b172353f17d93dd8.bin",1534580,1553120,"86eed14a143a58b172353f17d93dd8902a1010819ddb50d5a64fe9a6a44d9ea8"],"29ac223e51ec6ebdae00924cd01e08500dacc16aa313c96951cbd340cdeaeb91":["data/1547a623461a36c56189cdeb41fa67.bin",19082,37532,"1547a623461a36c56189cdeb41fa671b383ea6ba320b74ae31bab21deab55b91"],"9f16eedde94d438fcec07e4f108f8be3b8e59a6987d3631b0955384062da0387":["data/f79611a405d6b582b1907bd5626191.bin",1300887,4194304,"f79611a405d6b582b1907bd562619104343af2ff738877bc761a4b8ee6a36e4e"],"b5585ae6b2400b19bab95eec124b2812b0a55e8db988cdddd423dd49a63ce093":["data/d92a62f96559c7924be373b8d2b6ac.bin",1180477,4194304,"d92a62f96559c7924be373b8d2b6acda19008751cd5b9278f96b0022a3451c0f"],"a3101966d2014efa72da5ea9f034900ffe9afda3f6b93f3403c168ef42ecf8c5":["data/f3bf2aea273586104c6e015ee85bac.bin",1088636,4194304,"f3bf2aea273586104c6e015ee85bac55598d58fbd144470cb5591ff2f935ef86"],"a63bad15bd2b566c28d04be29176ddda96f92372d4ba8607ae7dc3482f8f9a81":["data/5494cb8b18a86ee3a9d278fa6ffa06.bin",858057,4194304,"5494cb8b18a86ee3a9d278fa6ffa06a52c20247177e0e953b65a3536d340f711"],"e7617acaf89dbafc23b1216219f47b2901cd408899998a7980982bf179612c63":["data/44934dfadda1205a3211d3e15961a4.bin",792561,4194304,"44934dfadda1205a3211d3e15961a4b7225065269ec805a9c48c68d50454af85"],"464d7d4de7ba04e4ca38193f307f440aac3103f7e0921e1161faa3e75b7a9336":["data/9364555f9049e16c9e35153bc82f14.bin",957844,4194304,"9364555f9049e16c9e35153bc82f1427c9f2e37c47236a3b5261c03b0241f43b"],"27fbbaa32f79d877431f9e261024e8d2ac1199d3db67e9f40bd86b2a3bfb9f62":["data/05987b567f74e678ddaab74b3f368a.bin",778459,4194304,"05987b567f74e678ddaab74b3f368ad7645ab20b2f5e277d7d5efd6d8098b3f6"],"1dcfe016a821f4ece6152daf6ddd787ecb63901977706db2391b5a973018ba76":["data/ff663ff89c7f90ff728597d284f9a6.bin",1048349,4194304,"ff663ff89c7f90ff728597d284f9a628fc8e1313a11e1dd388a3d948e834c95d"],"8bc995bfecd22b919e4b6ae6af575d6d8269e22f8a9d7d7068fdc6e043b9f4b5":["data/339cf75e88533db529285719271876.bin",1383037,4194304,"339cf75e88533db529285719271876b357dad2c60793fe03842c03b14c85bc0d"],"d96282de2360d67e3fe8c119e1008f3b6cb6cf0743b99dc2bd8cf99e59eb5c8a":["data/855389e5ab068f7180cd5d53f8785c.bin",732314,1766018,"855389e5ab068f7180cd5d53f8785c2c86b5bfdb7ee0f6afc078cecca152af5e"]},"sums":{}}, config={"args":[],"canvasResizePolicy":0,"emscriptenPoolSize":8,"ensureCrossOriginIsolationHeaders":false,"executable":"index","experimentalVK":false,"fileSizes":{"index.pck":111189984,"index.wasm":39514754},"focusCanvas":true,"gdextensionLibs":[],"godotPoolSize":4};
const data=plan.formats;
const touch=navigator.maxTouchPoints||0;
const hand=/Android|iPhone|iPad|iPod|Mobile|IEMobile|Silk|HarmonyOS/i.test(navigator.userAgent);
const pad=(navigator.platform==='MacIntel' || /Macintosh/.test(navigator.userAgent)) && touch>1;
const coarse=matchMedia('(pointer: coarse)').matches;
const noHover=matchMedia('(hover: none)').matches;
const apiPhone=navigator.userAgentData && navigator.userAgentData.mobile;
const guessed=(apiPhone || hand || pad || (touch>0 && coarse && noHover))?'mobile':'desktop';
const override=['mobile','desktop'].includes(q.get('device')) ? q.get('device') : 'auto';
const profile=override==='auto'?guessed:override, mobile=profile==='mobile';
// Texture residency is independent of touch controls, world detail and canvas size.
// The name of an adapter is never needed by the automatic selector.
const memHint=Number(navigator.deviceMemory)||0, threads=Number(navigator.hardwareConcurrency)||0;
const tierKey='blueFeather-bench-v3-'+profile, selectedTexture=q.get('textures');
let prior='';
try{const r=JSON.parse(localStorage.getItem(tierKey));if(r && Date.now()-r.at<14*86400000) prior=r.budget||''}catch(_){}
const smallMemory=memHint>0&&memHint<=4;
const canFit=memHint>=8&&threads>=7;
const tight=smallMemory||(!memHint&&threads>0&&threads<=4);
const autoMip=tight||prior==='light'||(mobile&&prior!=='roomy'&&!canFit);
const useCompact=selectedTexture==='lite'||(selectedTexture!=='hd'&&autoMip);
const startup=profile+(useCompact?'_mip':'');
if(useCompact)data[profile]=data[startup];
document.body.dataset.texture=useCompact?'lite':'hd';
let savedBudget='';
function noteBudget(level){
 if(selectedTexture==='hd'||selectedTexture==='lite'||(level!==0&&level!==2))return;
 const budget=level===2?'roomy':'light';
 if(savedBudget===budget)return;
 savedBudget=budget;
 try{localStorage.setItem(tierKey,JSON.stringify({at:Date.now(),budget}))}catch(_){}
}
const bench=q.get('bench')==='1', showFPS=bench||q.get('fps')==='1';
const times=[];
let lastSample=0,startedAt=0;
function resetBench(){times.length=0;lastSample=startedAt=0}
if(bench){
  find('fps').classList.add('bench');
  document.addEventListener('visibilitychange',resetBench);
  window.addEventListener('orientationchange',resetBench);
}
function measureWindow(now){
  if(document.hidden){resetBench();return}
  if(!lastSample){startedAt=lastSample=now;return}
  const period=now-lastSample;
  if(period>0)times.push([now,period]);
  lastSample=now;
  while(times.length && times[0][0]<now-30000)times.shift();
}
function summary(){
  if(!times.length)return '正在测帧率';
  const seconds=Math.min(30,Math.round((lastSample-startedAt)/1000));
  const spans=times.map(item=>item[1]).sort((a,b)=>a-b);
  const fps=1000*spans.length/spans.reduce((s,t)=>s+t,0);
  const pct=spans[Math.ceil(spans.length*.95)-1];
  const slow=spans.filter(t=>t>50).length;
  return '近'+seconds+'秒  '+fps.toFixed(1)+' FPS · P95 '+Math.round(pct)+'ms · >50ms '+slow+'次';
}
const diagnostics=q.get('options')==='1';
find('device').hidden=!diagnostics;
document.body.className=profile;
const screenType=mobile?'触屏版':'键鼠版';
let lastFrameTime=0,frames=0,seen=0,built=false,ready=false,stopped=false,menu=true;
const allBytes=data.engine.packed+data[profile].packed;
const mb=n=>(n/1000000).toFixed(1)+' MB';
// Single resolution budget. The browser canvas and the 3D framebuffer now match.
// Keep full width and aspect, and never change resolution while the player is moving.
const smallPhone=navigator.deviceMemory && navigator.deviceMemory<=4;
const nativeLimits=mobile?[smallPhone?1228800:1881600,1920*1080,2560*1440]:[1920*1080,2560*1440,3840*2160];
let activeQuality=0,maxPixels=nativeLimits[0];
function selectQuality(next) {
  if(next===activeQuality||![0,1,2].includes(next))return;
  activeQuality=next;maxPixels=nativeLimits[next];resized();
}
// Preference for the game canvas only. Browsers can ignore it or fall back to the default adapter.
{
  const create=game.getContext;
  game.getContext=function(kind,attrs,...rest){
    if(kind!=='webgl2')return create.call(this,kind,attrs,...rest);
    let gl=null;
    try{gl=create.call(this,kind,{...attrs,powerPreference:'high-performance'},...rest)}catch(_){}
    if(!gl)gl=create.call(this,kind,attrs,...rest);
    if(gl && showFPS && !game.dataset.adapter){
      // Optional, device-local diagnostic. No driver or model data is sent.
      try {
        const ext=gl.getExtension('WEBGL_debug_renderer_info');
        const name=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'';
        game.dataset.adapter=name||'WebGL 2';
        find('fps').title=game.dataset.adapter;
      }catch(_){}
    }
    return gl;
  };
}


const playing=find('playing');
let desired='auto',turn=0;
function turnScreen(){
  if(!mobile)return;
  desired=game.width>game.height?'portrait':'landscape';
  resized();
}
function resize(){
  const rw=room.clientWidth,rh=room.clientHeight;
  if(rw<1||rh<1)return;
  const physical=rw>rh?'landscape':'portrait';
  if(physical===desired)desired='auto';
  const angle=mobile&&desired!=='auto'?(desired==='landscape'?1:-1):0;
  if(turn!==angle){
    turn=angle;
    game.dataset.rotation=String(turn);
  }
  const w=turn?rh:rw,h=turn?rw:rh;
  playing.style.width=turn?w+'px':'100%';
  playing.style.height=turn?h+'px':'100%';
  playing.style.transform=turn>0?'translateX('+rw+'px) rotate(90deg)':turn<0?'translateY('+rh+'px) rotate(-90deg)':'none';
  game.dataset.layout=w>h?'landscape':'portrait';
  const zoom=Math.min(window.devicePixelRatio||1,mobile?(smallPhone?2:2.4):2,Math.sqrt(maxPixels/(w*h)));
  const width=Math.max(2,Math.floor(w*zoom)), height=Math.max(2,Math.floor(h*zoom));
  if(game.width!==width)game.width=width;
  if(game.height!==height)game.height=height;
}
let changing=false;
function resized(){
  if(changing)return;
  changing=true;requestAnimationFrame(()=>{changing=false;resize()});
}
resize();
window.addEventListener('resize',resized,{passive:true});
window.addEventListener('orientationchange',resized,{passive:true});
if(window.visualViewport)window.visualViewport.addEventListener('resize',resized,{passive:true});
if(window.ResizeObserver)new ResizeObserver(resized).observe(room);
function pick(mode){
  const dest=new URL(location.href), next=mode==='auto'?guessed:mode;
  if(mode==='auto')dest.searchParams.delete('device');else dest.searchParams.set('device',mode);
  if(next===profile){history.replaceState({},'',dest.href);paintModes(mode);dialog(false);return}
  location.replace(dest.href);
}
function paintModes(v){
  document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===v)));
  find('choice').textContent=(v==='auto'?'已自动选择':'正在使用')+screenType+'，首次加载 '+mb(allBytes)+'，进入后按需加载排练室。';
}
function dialog(open){
  find('controls').hidden=find('shade').hidden=!open;
  find('device').setAttribute('aria-expanded',String(open));
  if(open)find('close').focus({preventScroll:true});
  else if(ready)game.focus({preventScroll:true});
  else find('device').focus({preventScroll:true});
}
find('mode').textContent=screenType;
find('device').onclick=()=>dialog(true);
find('close').onclick=find('shade').onclick=()=>dialog(false);
find('desc').textContent='按屏幕选择操作方式与画面精度。切换后将重新加载游戏。';
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>pick(b.dataset.mode));
paintModes(override);
find('again').onclick=()=>location.reload();
window.addEventListener('keydown',e=>{
 if(find('controls').hidden)return;
 e.stopPropagation();
 if(e.key==='Escape'){e.preventDefault();dialog(false)}
 if(e.key==='Tab'){
   const list=[...find('controls').querySelectorAll('a,button')].filter(x=>!x.hidden);
   if(document.activeElement===list[list.length-1]&&!e.shiftKey){list[0].focus();e.preventDefault()}
   else if(document.activeElement===list[0]&&e.shiftKey){list[list.length-1].focus();e.preventDefault()}
 }
},true);
const full=find('full');
if(document.fullscreenEnabled && document.documentElement.requestFullscreen){
 full.hidden=false;
 const fullsync=()=>{full.textContent=document.fullscreenElement?'退出全屏':'进入全屏';resized()};
 document.addEventListener('fullscreenchange',fullsync);
 full.onclick=async()=>{
   try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();
       dialog(false)}
   catch(_){full.textContent='系统未允许全屏'}
 };
}
// Only count data that actually arrived. Preparation has a separate moving segment.
const phase=t=>{if(find('phase').textContent!==t)find('phase').textContent=t};
const track=find('track'),fill=find('fill');
let expanded=0,downloaded=0,step=0;
const rawTotal=data.engine.size+data[profile].size;
function stageBar(fraction,stage,caption,label,detail,extra){
  if(stopped||ready || stage<step)return;
  step=stage;
  const value=Math.min(100,Math.max(downloaded,100*fraction));
  downloaded=value;
  phase(caption);
  find('amount').textContent=label;
  find('volume').textContent=detail;
  if(extra!==undefined)find('hint').textContent=extra;
  track.setAttribute('aria-valuetext',caption+' '+label);
  if(stage<2)track.setAttribute('aria-valuenow',Math.floor(value));
  else track.removeAttribute('aria-valuenow');
  track.dataset.phase=String(stage);
  fill.style.transform='scaleX('+(value/100)+')';
}
function updateVisual(){
  if(stopped||ready||built||step>=3)return;
  const fraction=seen/allBytes,unpack=expanded/rawTotal;
  if(expanded>=rawTotal){
    stageBar(.82,3,'正在启动引擎','3 / 4','','首次进入需要准备画面');
  }else if(seen>=allBytes){
    stageBar(.72+.10*unpack,2,'正在解压资源','2 / 4',mb(expanded),'资源已下载');
  }else{
    const total=(seen/1000000).toFixed(1)+' / '+mb(allBytes);
    stageBar(.72*fraction+.10*unpack,1,'正在加载'+screenType,'1 / 4',total);
  }
}
function enteredStage(){
  stageBar(.91,4,'正在布置教室','4 / 4','','正在准备光影和人物');
}
function finalFrame(){
  track.dataset.phase='5';
  track.setAttribute('aria-valuenow','100');
  track.setAttribute('aria-valuetext','已就绪');
  phase('教室已就绪');fill.style.transform='scaleX(1)';
  find('amount').textContent='';find('hint').textContent='';
  find('volume').textContent='';
}
let displayPending=false;
function progress(){
 if(displayPending)return;
 displayPending=true;requestAnimationFrame(()=>{displayPending=false;updateVisual()});
}
function fail(reason,message){
 if(stopped)return;
 stopped=true;ready=false;
 cover.hidden=false;cover.classList.remove('enter');
 find('device').hidden=false;find('device').classList.remove('small');
 find('again').hidden=false;find('track').hidden=true;
 find('hint').textContent=message;
 find('volume').textContent=find('amount').textContent='';
 phase(reason);
}
function onFailed(err){
 console.error(err);
 if(location.protocol==='file:')fail('请通过网址打开','浏览器无法直接读取磁盘里的游戏资源。请打开托管后的网址。');
 else if(!navigator.onLine)fail('网络已断开','重新连接后再试，可以复用已缓存的文件。');
 else if(/Missing block|Unexpected response|Incomplete block|Block verification|Decode failed/.test(String(err)))fail('游戏资源没有加载完整','重新打开可继续使用已缓存的资源。若仍失败，请检查网站的 data 目录。');
 else fail('教室没有打开','请检查网络后重试。设备内存不足时，可在右上角选触屏版。');
}
find('hint').textContent=mobile?'进入后可点按切换横竖屏':'支持键盘与鼠标';
updateVisual();

// Only the engine's two pack requests use this loader. Leave the page's native fetch untouched.
let helper;
async function inflate(stored,sz){
  if('DecompressionStream' in window){
    try{
      const stream=new Blob([stored]).stream().pipeThrough(new DecompressionStream('gzip'));
      return new Uint8Array(await new Response(stream).arrayBuffer());
    }catch(_){}
  }
  if(!helper)helper=new Promise((ok,fail)=>{
    const el=document.createElement('script');el.src='inflate.js';el.onload=ok;el.onerror=fail;
    document.head.appendChild(el);
  });
  await helper;
  return window.fflate.gunzipSync(stored);
}
const rawDone=new Map(),bytesSeen=new Map();
async function digest(data){
  const h=await crypto.subtle.digest('SHA-256',data);
  return [...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
function updateN(name,n,total){
  let old=bytesSeen.get(name)||0,high=Math.max(old,Math.min(total,n));
  bytesSeen.set(name,high);seen+=high-old;progress();
}
async function fetchPart(id,report=updateN,lazy=false){
  const [path,n,unpacked,hash]=plan.parts[id];
  for(let attempt=0;attempt<3;attempt++){
    const ctrl=new AbortController();
    let timer;
    function tick(){clearTimeout(timer);timer=setTimeout(()=>ctrl.abort(),lazy?12000:50000)}
    try{
      tick();
      let r=await fetch(path,{cache:attempt?'reload':'force-cache',credentials:'same-origin',signal:ctrl.signal});
      if(!r.ok || r.headers.get('Content-Type')?.includes('text/html'))throw new Error('Missing block '+path+' '+r.status);
      let b;
      if(r.body?.getReader){
        b=new Uint8Array(n);const rd=r.body.getReader();let pos=0;
        while(true){
          let p=await rd.read();if(p.done)break;
          tick();
          if(p.value.byteLength+pos>n)throw new Error('Unexpected response for '+path);
          b.set(p.value,pos);pos+=p.value.byteLength;
          report(path,pos,n);
        }
        if(pos!==n)throw new Error('Incomplete block '+path);
      }else b=new Uint8Array(await r.arrayBuffer());
      clearTimeout(timer);
      if(b.byteLength!==n || (window.crypto?.subtle && await digest(b)!==hash))throw new Error('Block verification '+path);
      if(lazy&&!urgent)await nextSlice();
      let x=await inflate(b,unpacked);
      if(x.byteLength!==unpacked)throw new Error('Decode failed '+path);
      report(path,n,n);
      return x;
    }catch(err){
      ctrl.abort();
      if(attempt===2)throw err;
      await new Promise(ok=>setTimeout(ok,340*(attempt+1)));
    }finally{clearTimeout(timer)}
  }
}
async function materialize(which,tracker){
  const def=data[which],buffer=new Uint8Array(def.size);let next=0;
  async function worker(){
    while(next<def.regions.length){
      const [id,ranges]=def.regions[next++];
      const x=await fetchPart(id);
      for(const [offset,dest,n] of ranges){
        buffer.set(x.subarray(offset,offset+n),dest);
        tracker.loaded+=n;expanded+=n;progress();
      }
    }
  }
  await Promise.all(Array.from({length:which==='engine'?2:mobile?3:4},worker));
  if(tracker.loaded!==def.size)throw new Error('Bad file size for '+which);
  tracker.done=true;
  if(expanded>=rawTotal){
    updateVisual();
    // Let the browser commit the last progress update before the engine initializes.
    if(!document.hidden)await new Promise(done=>{
      const timer=setTimeout(done,80);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{clearTimeout(timer);done()}));
    });
  }
  return buffer.buffer;
}

// Only a complete, one-shot ArrayBuffer from this loader may become MEMFS storage.
const bfPackHandoff = new WeakMap();
function bfGivePack(path,buffer,size) {
    if (buffer instanceof ArrayBuffer && !buffer.resizable && buffer.byteLength === size && size > 0) {
        bfPackHandoff.set(buffer, path);
    }
    return buffer;
}
function bfTakePack(path,buffer) {
    if (!(buffer instanceof ArrayBuffer) || buffer.resizable || !buffer.byteLength) return false;
    if (bfPackHandoff.get(buffer) !== path || !/^(?:index\.pck|\/tmp\/bf_room_[012]\.pck)$/.test(path)) return false;
    return bfPackHandoff.delete(buffer);
}

function load(file,tracker,raw){
 const which=file==='index.wasm'?'engine':profile;
 if(!rawDone.has(which)){
   const work=materialize(which,tracker).then(data=>{
     rawDone.delete(which);
     if (!raw && file==='index.pck' && which===profile) bfGivePack(file,data,plan.formats[profile].size);
     return raw?new Response(data,{headers:{'Content-Type':'application/wasm'}}):data;
   });
   rawDone.set(which,work);
 }
 return rawDone.get(which);
}
// Deferred stock for the rehearsal room. No requests before actual play.
// Each stage is validated before mount. A retry keeps earlier successful blocks.
let engine;
const extraNames=['light_'+profile,'hall','winds'];
const stock=extraNames.map((name,i)=>({
    name,def:data[name],stage:i,source:null,blocks:new Map(),reading:false,
    bytes:0,progress:new Map(),written:false,mounted:false,error:false
}));
let requested=false,urgent=false,feeding=false,wanted=0;
const nextSlice=()=>new Promise(resolve=>{
    if(document.hidden||urgent){setTimeout(resolve,0);return}
    if('requestIdleCallback' in window)requestIdleCallback(()=>resolve(),{timeout:60});
    else setTimeout(resolve,9);
});
function reportPart(job,path,amount,total){
    let prev=job.progress.get(path)||0,cur=Math.max(prev,Math.min(total,amount));
    job.progress.set(path,cur);job.bytes+=cur-prev;
}
async function install(job){
    job.reading=true;
    const def=job.def;
    try{
        if(!job.source)job.source=new Uint8Array(def.size);
        const queue=def.regions.filter(([id])=>!job.blocks.has(id));
        let next=0,failed=false;
        const work=async()=>{
            while(!failed&&!stopped&&next<queue.length){
                const [id,ranges]=queue[next++];
                try{
                    const chunk=await fetchPart(id,(k,n,sz)=>reportPart(job,k,n,sz),true);
                    for(const [from,to,n] of ranges)job.source.set(chunk.subarray(from,from+n),to);
                    job.blocks.set(id,true);
                    if(!urgent)await nextSlice();
                }catch(e){failed=true}
            }
        };
        const count=navigator.connection?.saveData&&!urgent?1:urgent?3:2;
        await Promise.all(Array.from({length:count},work));
        if(stopped)return;
        if(failed||job.blocks.size!==def.regions.length)throw Error('deferred block incomplete');
        if(window.crypto?.subtle&&(await digest(job.source))!==def.sha256){
            job.blocks.clear();job.progress.clear();job.bytes=0;
            throw Error('deferred pack checksum');
        }
        await nextSlice();
        if(stopped)return;
        const path='/tmp/bf_room_'+job.stage+'.pck';
        engine.copyToFS(path,bfGivePack(path,job.source.buffer,def.size));
        job.source=null;
        job.written=true;
    }catch(err){
        job.error=true;
    }finally{job.reading=false}
}
async function feed(){
    if(feeding||stopped||!requested)return;
    feeding=true;
    try{
        for(const item of stock){
            if(item.error||stopped)return;
            if(!item.written)await install(item);
            if(item.error||stopped)return;
            if(item.stage>=wanted)urgent=false;
        }
    }finally{feeding=false}
}
function requireStock(level=1,fast=false){
    if(stopped)return;
    wanted=level;
    if(fast){
        urgent=true;
        for(const item of stock.slice(0,level+1)){
            if(item.error){
                item.error=false;
                if(item.written){
                    item.written=false;item.blocks.clear();item.bytes=0;item.progress.clear()
                }
            }
        }
    }
    if(!requested){
        requested=true;
        if(!fast){setTimeout(feed,360);return}
    }
    feed();
}
function packStatus(i){
    const item=stock[i];
    return item.error?-1:item.written?100:Math.min(99,Math.floor(100*item.bytes/item.def.packed));
}
function packPercent(last){
    const items=last===2?[stock[2]]:stock.slice(0,2);
    if(items.some(v=>v.error))return -1;
    if(items.every(v=>v.mounted))return 100;
    return Math.min(99,Math.floor(100*items.reduce((t,v)=>t+v.bytes,0)/items.reduce((t,v)=>t+v.def.packed,0)));
}
function reportMount(i,ok){
    const item=stock[i];item.mounted=!!ok;item.error=!ok;
    if(ok)feed();
}
window.addEventListener('online',()=>{
    if(requested&&!stopped&&stock.some(v=>v.error))requireStock(2,true);
});

const bridge=window.BlueFeather={
  bfTakePack,
  deferred:true,requireStock,packStatus,packPercent,reportMount,
  profile,load,turnScreen,measure:showFPS,
  quality:-1,noteBudget,
  steady:q.get('steady')==='1',captions:q.get('captions')!=='0',
  changed(quality){selectQuality(quality)},
  moment(){},
  entering:enteredStage,
  sceneBuilt(){built=true;enteredStage()},
  painted(){
    if(stopped||ready)return;
    finalFrame();ready=true;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(stopped)return;
      cover.classList.add('enter');
      if(find('controls').hidden)game.focus({preventScroll:true});
      find('device').hidden=!diagnostics||!menu;find('device').classList.add('small');
      document.body.dataset.running=profile;
      setTimeout(()=>{if(!stopped)cover.hidden=true},470);
    }));
  },
  menu(isMenu){
    if(bench && menu!==!!isMenu)resetBench();
    menu=!!isMenu;
    if(ready && !stopped){
      find('device').hidden=!diagnostics||!menu;
      if(!menu && !find('controls').hidden)dialog(false);
    }
  },
  present(){
    const now=performance.now();
    
    if(find('fps').hidden)return;
    if(bench)measureWindow(now);
    if(!lastFrameTime || document.hidden || now-lastFrameTime>2300){
      lastFrameTime=now;frames=0;return;
    }
    frames++;
    if(now-lastFrameTime>=1000){
      const adapter=game.dataset.adapter||'';
      const gpu=adapter.match(/(?:RTX|GTX)\s?\d{3,4}(?:\s?Ti)?|Apple M\d(?: Pro| Max| Ultra)?|Intel(?:\(R\))? (?:Iris(?:\(R\))?|UHD|Arc)|Adreno(?: \(TM\))? \d+|Mali-\w+/i);
      find('fps').textContent=bench?summary():(gpu?gpu[0]+' · ':'')+(1000*frames/(now-lastFrameTime)).toFixed(1)+' FPS';
      lastFrameTime=now;frames=0;
    }
  }
};
function meter(active){
  if(bench)resetBench();
  bridge.measure=active;lastFrameTime=0;frames=0;
  find('meter').textContent=active?'隐藏帧率':'显示帧率';
  find('fps').textContent='··· FPS';find('fps').hidden=!active;
}
meter(showFPS);find('meter').onclick=()=>{meter(find('fps').hidden);dialog(false)};
document.addEventListener('visibilitychange',()=>{lastFrameTime=0;frames=0});
game.addEventListener('webglcontextlost',()=>fail('画面中断','图形上下文中断。关闭占用显存的其他应用后可以重试。'));
function launch(){
  if(location.protocol==='file:'){onFailed('Use an HTTP origin');return}
  const missing=Engine.getMissingFeatures({threads:false});
  if(missing.length){fail('浏览器缺少图形支持','请使用支持 WebGL 2 和 WebAssembly 的新版手机或电脑浏览器。');return}
  config.canvas=game;config.canvasResizePolicy=0;
  config.fileSizes['index.pck']=data[profile].size;
  config.fileSizes['index.wasm']=data.engine.size;
  config.onExit=()=>{fail('教室已关闭','设置保存在当前浏览器。');find('again').textContent='再次进入'};
  engine=new Engine(config);
  engine.startGame().catch(onFailed);
}
window.addEventListener('unhandledrejection',e=>{if(!ready && !stopped)onFailed(e.reason)});
try{launch()}catch(error){onFailed(error)}
})();
