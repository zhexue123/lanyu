'use strict';
(function(){
const find=id=>document.getElementById(id);
const game=find('canvas'), room=find('room'), cover=find('cover'), q=new URLSearchParams(location.search);
const plan={"formats":{"mobile":{"size":111081284,"sha256":"876281cc44e3e4b020ceb883012a284dc239f09dc6fd6313444370f0501df09c","regions":[["8981a941eb04d9b69250dd14011fdb5245cc41e68762006b7c06b0cebc3b3399",[[0,0,112],[112,104740240,3310304]]],["1285027139972c3f61f568bf59ab0d1e542c0d502049997b463c80de1ded48c3",[[0,108050544,2973264],[2973264,111038208,43076]]],["2537984b10aa473d2e5ba6e3b161e8c9caaee5922c0b32e93ded8510f0a1ebde",[[0,112,4194304]]],["497ac335133e65e22a4441b208417ad7e7bf831c82e6e2fdb6de04f52c4d0b37",[[0,4194416,4194304]]],["4641f7c14805a1cf803b0e94a589d7a9483a3c9c2a20f792448c47685fd24414",[[0,8388720,4194304]]],["048d08a7036fadceae1c298e3444b419da00b608aa4698655753a60098c0ccaf",[[0,12583024,2049728]]],["e6a6745a9ff30803f1af3db0331ddedb3f74a62d71a7456178f7d5b2d89e43b0",[[0,14632752,4077872]]],["9186685134868452f625c4446e77afe8fdcd2fa9056b6e87c7ab42ff553782ca",[[0,18710624,727056],[687936,38830416,39120],[727056,19437680,774368],[1415856,38869824,85568],[1501424,20212048,272]]],["587a2a44f27a26a9b10ebdeb1f8dcc49a7853643367a302e4cde043889570634",[[0,20212320,4194304]]],["fa237f7fd8c0e6260986554a879e75c41da0bb3e7e304375ff7916ebe4cc4a28",[[0,24406624,4194304]]],["87c1ef2ed5b5419ebe2d01fdc6ee8dac8b265db9bbd50f5aaa6fdc91340d4439",[[0,28600928,4194304]]],["6a9ac683e84816035296e4ba1a012e4433122612cda580575614013812f41f8f",[[0,32795232,796160]]],["76e7b68f05dd3835aac1f576d6ef8fdad35fe1e8f46192fd15dc6fa308da1b11",[[0,33591392,3691136]]],["4d36a9a512c58e1eaa2deee29fe4a274c34b0207d26a0646c095453d05d39280",[[0,37282528,1547888],[1547888,38869536,288],[1548176,38955392,2277776]]],["0428629b2134127e4f39a616781818221a3b9b1d9b7a1be26c8344497f9bdf8b",[[0,41233168,3634704]]],["8fab878c3542fe6eedaa61a37e3f40ec880a40dcd2730f90a03f1f4fb9865d02",[[0,44867872,3777296]]],["da6fee540f74000ac2ba47e546b8952ebb39561c2b4ea7a91863dab3053d187f",[[0,48645168,1893632]]],["9e9f3438ee44279b3830556788f6fce421b8e7a60b845e890d241fd1e6fa0816",[[0,50538800,4194304]]],["1a7e110f56154dc9992150e46f2e662d21c2f8b04f1e5bade6cf8cda0b7da5aa",[[0,54733104,3127552]]],["b714210d5801e0bc8a5778c6d4613eef28061b05c0f6b82c4240e2a1b44d8685",[[0,57860656,3957424]]],["b807d5bc356ac3689a4ba4546cfff66de8ac0e8c6d6a5465a406d7d6e44a0e2a",[[0,61818080,2861872]]],["1367a5e127168adeb6f172fd911c17def51328bf50befa10a938e5ed1a77212e",[[0,64679952,3420768],[3348304,78472832,72464],[3420768,68100720,272]]],["e88f0a56ceb48d6cb212b90f1a8fb72d5907703a2514b3654c0c220d8104b600",[[0,68100992,2270912]]],["f12ba5610017870b72219e0fc5da5c9c53ecf258c6a44a9bbb07758bf3852cbb",[[0,70371904,4143888]]],["0a33e6052cd98ef1e533a1e366dc09e74f259c118429f1442124f9cb963fd7a3",[[0,74515792,3957040],[3957040,78545296,272]]],["5d2660a588a1d4339f0cca966e051ce08c65e4e7473b136b4aa9a9a4a22cfed4",[[0,78545568,4146080]]],["22caf11689cfebae51862cef347986d894a8a6ef973b2aa3ac31357bfb4c6679",[[0,82691648,4185312]]],["f3f973e995cb6b473726e95060b377993407badb5773ad826105a31a37a565f0",[[0,86876960,3964880]]],["fe16fcee1cf9b8a97e5b32b563b56a05d707647b6609222bfd9815c6b7e9b695",[[0,90841840,3903504]]],["02c39cbdac94a0017a7f8b5df087921f6acef0a69bdc889e2fcd0f4d888b26cd",[[0,94745344,2353632]]],["ced4c2f57fa126818d0b2b7f8df31746982e14e71886bb7a91f7edba8a2b2066",[[0,97098976,3787104]]],["4bcd866d5d3f571b29cf4fe34af7ebc7be3376d9a2a0cb51297b6fd8de62f559",[[0,100886080,3854160],[3854160,111023808,14400]]]],"packed":101516790},"desktop":{"size":120372136,"sha256":"01eac742fbaca6a35e7148a14c9e5c05750c816bf75c417a1e3748ff4dd8330d","regions":[["2537984b10aa473d2e5ba6e3b161e8c9caaee5922c0b32e93ded8510f0a1ebde",[[0,112,4194304]]],["497ac335133e65e22a4441b208417ad7e7bf831c82e6e2fdb6de04f52c4d0b37",[[0,4194416,4194304]]],["4641f7c14805a1cf803b0e94a589d7a9483a3c9c2a20f792448c47685fd24414",[[0,8388720,4194304]]],["048d08a7036fadceae1c298e3444b419da00b608aa4698655753a60098c0ccaf",[[0,12583024,2049728]]],["e6a6745a9ff30803f1af3db0331ddedb3f74a62d71a7456178f7d5b2d89e43b0",[[0,14632752,4077872]]],["9186685134868452f625c4446e77afe8fdcd2fa9056b6e87c7ab42ff553782ca",[[0,18710624,727056],[687936,38830416,39120],[727056,19437680,774368],[1415856,38869824,85568],[1501424,20212048,272]]],["587a2a44f27a26a9b10ebdeb1f8dcc49a7853643367a302e4cde043889570634",[[0,20212320,4194304]]],["fa237f7fd8c0e6260986554a879e75c41da0bb3e7e304375ff7916ebe4cc4a28",[[0,24406624,4194304]]],["87c1ef2ed5b5419ebe2d01fdc6ee8dac8b265db9bbd50f5aaa6fdc91340d4439",[[0,28600928,4194304]]],["6a9ac683e84816035296e4ba1a012e4433122612cda580575614013812f41f8f",[[0,32795232,796160]]],["76e7b68f05dd3835aac1f576d6ef8fdad35fe1e8f46192fd15dc6fa308da1b11",[[0,33591392,3691136]]],["4d36a9a512c58e1eaa2deee29fe4a274c34b0207d26a0646c095453d05d39280",[[0,37282528,1547888],[1547888,38869536,288],[1548176,38955392,2277776]]],["0428629b2134127e4f39a616781818221a3b9b1d9b7a1be26c8344497f9bdf8b",[[0,41233168,3634704]]],["8fab878c3542fe6eedaa61a37e3f40ec880a40dcd2730f90a03f1f4fb9865d02",[[0,44867872,3777296]]],["da6fee540f74000ac2ba47e546b8952ebb39561c2b4ea7a91863dab3053d187f",[[0,48645168,1893632]]],["9e9f3438ee44279b3830556788f6fce421b8e7a60b845e890d241fd1e6fa0816",[[0,50538800,4194304]]],["1a7e110f56154dc9992150e46f2e662d21c2f8b04f1e5bade6cf8cda0b7da5aa",[[0,54733104,3127552]]],["b714210d5801e0bc8a5778c6d4613eef28061b05c0f6b82c4240e2a1b44d8685",[[0,57860656,3957424]]],["b807d5bc356ac3689a4ba4546cfff66de8ac0e8c6d6a5465a406d7d6e44a0e2a",[[0,61818080,2861872]]],["1367a5e127168adeb6f172fd911c17def51328bf50befa10a938e5ed1a77212e",[[0,64679952,3420768],[3348304,78472832,72464],[3420768,68100720,272]]],["e88f0a56ceb48d6cb212b90f1a8fb72d5907703a2514b3654c0c220d8104b600",[[0,68100992,2270912]]],["f12ba5610017870b72219e0fc5da5c9c53ecf258c6a44a9bbb07758bf3852cbb",[[0,70371904,4143888]]],["0a33e6052cd98ef1e533a1e366dc09e74f259c118429f1442124f9cb963fd7a3",[[0,74515792,3957040],[3957040,78545296,272]]],["5d2660a588a1d4339f0cca966e051ce08c65e4e7473b136b4aa9a9a4a22cfed4",[[0,78545568,4146080]]],["22caf11689cfebae51862cef347986d894a8a6ef973b2aa3ac31357bfb4c6679",[[0,82691648,4185312]]],["f3f973e995cb6b473726e95060b377993407badb5773ad826105a31a37a565f0",[[0,86876960,3964880]]],["fe16fcee1cf9b8a97e5b32b563b56a05d707647b6609222bfd9815c6b7e9b695",[[0,90841840,3903504]]],["02c39cbdac94a0017a7f8b5df087921f6acef0a69bdc889e2fcd0f4d888b26cd",[[0,94745344,394576],[394576,112591216,23344],[417920,103014240,1935712]]],["ced4c2f57fa126818d0b2b7f8df31746982e14e71886bb7a91f7edba8a2b2066",[[0,104949952,3787104]]],["4bcd866d5d3f571b29cf4fe34af7ebc7be3376d9a2a0cb51297b6fd8de62f559",[[0,108737056,3854160],[3854160,120314656,14400]]],["43a0bd84a4f30dddc566321eccdb7ec3111b8f02e37b8c05551d7c3e13eb9f37",[[0,0,112]]],["c881b983446a29d053beefc390c73897f4e209a85ab6aabf7c34a29e5e330548",[[0,95139920,4194304]]],["064bc50d6592f167b91a1a481fe6c586d36376bb147c31bbb5a1f383e4a32a06",[[0,99334224,3680016]]],["09c83da9924dad1eedbaae418a014e377157ee8072c78234da2bc933ea32b5ed",[[0,112614560,4194304]]],["c6895a29b84e3e447ef7c61962e8193af34913816524832b59155a25ba11c3c6",[[0,116808864,3505792],[3505792,120329056,43080]]]],"packed":110811623},"engine":{"size":39514754,"sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","regions":[["9f16eedde94d438fcec07e4f108f8be3b8e59a6987d3631b0955384062da0387",[[0,0,4194304]]],["b5585ae6b2400b19bab95eec124b2812b0a55e8db988cdddd423dd49a63ce093",[[0,4194304,4194304]]],["a3101966d2014efa72da5ea9f034900ffe9afda3f6b93f3403c168ef42ecf8c5",[[0,8388608,4194304]]],["a63bad15bd2b566c28d04be29176ddda96f92372d4ba8607ae7dc3482f8f9a81",[[0,12582912,4194304]]],["e7617acaf89dbafc23b1216219f47b2901cd408899998a7980982bf179612c63",[[0,16777216,4194304]]],["464d7d4de7ba04e4ca38193f307f440aac3103f7e0921e1161faa3e75b7a9336",[[0,20971520,4194304]]],["27fbbaa32f79d877431f9e261024e8d2ac1199d3db67e9f40bd86b2a3bfb9f62",[[0,25165824,4194304]]],["1dcfe016a821f4ece6152daf6ddd787ecb63901977706db2391b5a973018ba76",[[0,29360128,4194304]]],["8bc995bfecd22b919e4b6ae6af575d6d8269e22f8a9d7d7068fdc6e043b9f4b5",[[0,33554432,4194304]]],["d96282de2360d67e3fe8c119e1008f3b6cb6cf0743b99dc2bd8cf99e59eb5c8a",[[0,37748736,1766018]]]],"packed":10120621}},"parts":{"8981a941eb04d9b69250dd14011fdb5245cc41e68762006b7c06b0cebc3b3399":["data/2b3f1ad5c995d7c66f4dd2b78b1c42.bin",3310895,3310416,"2b3f1ad5c995d7c66f4dd2b78b1c424ec86d7f55e3da26b90c13d543bd7bd4f1"],"1285027139972c3f61f568bf59ab0d1e542c0d502049997b463c80de1ded48c3":["data/bbdca8d4dc167da6272897b001b969.bin",2995695,3016340,"bbdca8d4dc167da6272897b001b969a11eae4f48f7c81dc8b51fa5e7c7182a3f"],"2537984b10aa473d2e5ba6e3b161e8c9caaee5922c0b32e93ded8510f0a1ebde":["data/ab8f882a42124fea52dca7b03fe531.bin",4137305,4194304,"ab8f882a42124fea52dca7b03fe5317d45c02959106f190377c5316c07e75268"],"497ac335133e65e22a4441b208417ad7e7bf831c82e6e2fdb6de04f52c4d0b37":["data/746940bdd082e0c554eab6e3112cf7.bin",3531876,4194304,"746940bdd082e0c554eab6e3112cf7c2359760d316ee5995b58ffb53cf5a6a0e"],"4641f7c14805a1cf803b0e94a589d7a9483a3c9c2a20f792448c47685fd24414":["data/a32d9c6ee9ae376e9a05cdd5ddb6b6.bin",4043042,4194304,"a32d9c6ee9ae376e9a05cdd5ddb6b65ba981242c9a2b198f7d7d9e122d277f2d"],"048d08a7036fadceae1c298e3444b419da00b608aa4698655753a60098c0ccaf":["data/8e99b74a52e32f21a8018789016667.bin",1989398,2049728,"8e99b74a52e32f21a801878901666743ef0cde6a4f032e8af3eb98592c91d717"],"e6a6745a9ff30803f1af3db0331ddedb3f74a62d71a7456178f7d5b2d89e43b0":["data/0de7300f171b0a2014cc0584c1803a.bin",3916711,4077872,"0de7300f171b0a2014cc0584c1803a1d8a39d872ad83691b1d69dfa919d74f95"],"9186685134868452f625c4446e77afe8fdcd2fa9056b6e87c7ab42ff553782ca":["data/a1ad4fb7bae74ee9aa34cff2ae3bd6.bin",1491523,1501696,"a1ad4fb7bae74ee9aa34cff2ae3bd69701a83176a173ac9a9242aaadaff2914a"],"587a2a44f27a26a9b10ebdeb1f8dcc49a7853643367a302e4cde043889570634":["data/b4cc66c699c8424045939bfc1ed049.bin",4137015,4194304,"b4cc66c699c8424045939bfc1ed0499a0a75a0b7dddc13a0d2992f63c015276e"],"fa237f7fd8c0e6260986554a879e75c41da0bb3e7e304375ff7916ebe4cc4a28":["data/d7483a78c15a6d58cd1cb6fbbed88e.bin",3647763,4194304,"d7483a78c15a6d58cd1cb6fbbed88e3757ace7a2739c8a7edb08e8735fca4707"],"87c1ef2ed5b5419ebe2d01fdc6ee8dac8b265db9bbd50f5aaa6fdc91340d4439":["data/c0ca6e5d8766b2989889f105b9ac37.bin",4058316,4194304,"c0ca6e5d8766b2989889f105b9ac37d496dda03f214f748faec10ed4ce68885d"],"6a9ac683e84816035296e4ba1a012e4433122612cda580575614013812f41f8f":["data/e1464707ec095bb3108f5b316657e7.bin",777996,796160,"e1464707ec095bb3108f5b316657e78b39c2e644254c18d2ddae1ff5da3215bd"],"76e7b68f05dd3835aac1f576d6ef8fdad35fe1e8f46192fd15dc6fa308da1b11":["data/e97c0874d098bcd3a6c0909a26a213.bin",3543022,3691136,"e97c0874d098bcd3a6c0909a26a213a3298545352bafb688d73d864d673595d7"],"4d36a9a512c58e1eaa2deee29fe4a274c34b0207d26a0646c095453d05d39280":["data/6997db44a0c9bfc8fd36550685ddcc.bin",3733703,3825952,"6997db44a0c9bfc8fd36550685ddcc6e14c2e6851774a3e11e313d9080a63e16"],"0428629b2134127e4f39a616781818221a3b9b1d9b7a1be26c8344497f9bdf8b":["data/82daf7220d6d4b00d80f7a57896f34.bin",2892281,3634704,"82daf7220d6d4b00d80f7a57896f340d5816c5d16e9c2bc451708cdc13032689"],"8fab878c3542fe6eedaa61a37e3f40ec880a40dcd2730f90a03f1f4fb9865d02":["data/673630b05e55d4ffdcd417383f3082.bin",3668103,3777296,"673630b05e55d4ffdcd417383f30823843a5676339bf99fd779b9455fc9461be"],"da6fee540f74000ac2ba47e546b8952ebb39561c2b4ea7a91863dab3053d187f":["data/9633110aa34cc4ec0796eb7d8aca4e.bin",1860697,1893632,"9633110aa34cc4ec0796eb7d8aca4eca83367877bec9ca2bbea5fce009a0b78e"],"9e9f3438ee44279b3830556788f6fce421b8e7a60b845e890d241fd1e6fa0816":["data/0ad11e218a4f5ef61b29959ebf4781.bin",4072146,4194304,"0ad11e218a4f5ef61b29959ebf478100eaebc795959b2fada3b0b4771575bb3e"],"1a7e110f56154dc9992150e46f2e662d21c2f8b04f1e5bade6cf8cda0b7da5aa":["data/22cd747ae33d407a8625509858ac18.bin",3112800,3127552,"22cd747ae33d407a8625509858ac1829bc01e002a9567e90b3856c420ea92194"],"b714210d5801e0bc8a5778c6d4613eef28061b05c0f6b82c4240e2a1b44d8685":["data/434239d3639c1a0129c4b2e3e98843.bin",3776333,3957424,"434239d3639c1a0129c4b2e3e98843ddb377c92aac32492b10fab928e35ce6a9"],"b807d5bc356ac3689a4ba4546cfff66de8ac0e8c6d6a5465a406d7d6e44a0e2a":["data/daafb65b6ab0d3cb9cc005b96661f1.bin",2747941,2861872,"daafb65b6ab0d3cb9cc005b96661f14561865fc334b24ef7ad476f03db783b2b"],"1367a5e127168adeb6f172fd911c17def51328bf50befa10a938e5ed1a77212e":["data/27f6cc7fa59122914519f51d7cc21a.bin",3388027,3421040,"27f6cc7fa59122914519f51d7cc21a01edfe3720b596c78c3fbd5e8173c2c509"],"e88f0a56ceb48d6cb212b90f1a8fb72d5907703a2514b3654c0c220d8104b600":["data/5c9a010e8ec1ce4e1727766d7ac1a6.bin",2224978,2270912,"5c9a010e8ec1ce4e1727766d7ac1a671757cb54eb985fc5c6310da9fccb4bb90"],"f12ba5610017870b72219e0fc5da5c9c53ecf258c6a44a9bbb07758bf3852cbb":["data/fa474de53d7ec554ba094c439fa632.bin",4051598,4143888,"fa474de53d7ec554ba094c439fa632b00605f53399004450bf13e5e115b07e17"],"0a33e6052cd98ef1e533a1e366dc09e74f259c118429f1442124f9cb963fd7a3":["data/530e6bb53c3e52d199eee6c4506c27.bin",3839665,3957312,"530e6bb53c3e52d199eee6c4506c279d61ae92751ba857e4dbc7bad3d3d0df2a"],"5d2660a588a1d4339f0cca966e051ce08c65e4e7473b136b4aa9a9a4a22cfed4":["data/7c6e0400e3d683ecef2ea833dbb624.bin",4105493,4146080,"7c6e0400e3d683ecef2ea833dbb6244e8fa9e4eb8f5e05dad382802a0b78aaf2"],"22caf11689cfebae51862cef347986d894a8a6ef973b2aa3ac31357bfb4c6679":["data/a9de215fb538bb3645cc4077500707.bin",3846185,4185312,"a9de215fb538bb3645cc407750070758d6d00a65cc399e0444ba7cd058a24146"],"f3f973e995cb6b473726e95060b377993407badb5773ad826105a31a37a565f0":["data/39917d5d180b7ed317eb18b3372f3f.bin",3368218,3964880,"39917d5d180b7ed317eb18b3372f3f6d5e70b486bebedba1ae63096fb05eccd4"],"fe16fcee1cf9b8a97e5b32b563b56a05d707647b6609222bfd9815c6b7e9b695":["data/68f40979d43f6d02e2d8fe357db6fd.bin",3346074,3903504,"68f40979d43f6d02e2d8fe357db6fd1593d6b0931f56156cc40d01531e2d3d01"],"02c39cbdac94a0017a7f8b5df087921f6acef0a69bdc889e2fcd0f4d888b26cd":["data/14c415775f92acfa914989c1793432.bin",2297084,2353632,"14c415775f92acfa914989c1793432004744965957b90cece820cc3efb089973"],"ced4c2f57fa126818d0b2b7f8df31746982e14e71886bb7a91f7edba8a2b2066":["data/231572e78c5ffba24b9c6ce9f7ecd9.bin",1370887,3787104,"231572e78c5ffba24b9c6ce9f7ecd9570955f66d52d19885f41ec5603bdc4529"],"4bcd866d5d3f571b29cf4fe34af7ebc7be3376d9a2a0cb51297b6fd8de62f559":["data/fc9780d21b5bb0dd436836b6de3954.bin",2234020,3868560,"fc9780d21b5bb0dd436836b6de3954001beb99980c27793f8ccff50ab5786188"],"43a0bd84a4f30dddc566321eccdb7ec3111b8f02e37b8c05551d7c3e13eb9f37":["data/efa66abab6ed8664f276188e1d0e80.bin",45,112,"efa66abab6ed8664f276188e1d0e80419446122ec0b5ca99435ab6a382b3943c"],"c881b983446a29d053beefc390c73897f4e209a85ab6aabf7c34a29e5e330548":["data/8303674e27e24a372f6945d9325fde.bin",4195602,4194304,"8303674e27e24a372f6945d9325fdeec0a86c237113e87e65fec0aa5756340f0"],"064bc50d6592f167b91a1a481fe6c586d36376bb147c31bbb5a1f383e4a32a06":["data/9ea517b334d3e5dd0190755267e04b.bin",3681159,3680016,"9ea517b334d3e5dd0190755267e04bb31ae9ef71e0741e5aa4430aaadbd28dcd"],"09c83da9924dad1eedbaae418a014e377157ee8072c78234da2bc933ea32b5ed":["data/57a6f418e6ea3138d69340c708f675.bin",4195602,4194304,"57a6f418e6ea3138d69340c708f6753092555933780a6719a512a92541ddfeab"],"c6895a29b84e3e447ef7c61962e8193af34913816524832b59155a25ba11c3c6":["data/c8fa8aa7df14aa75e95792beded272.bin",3529015,3548872,"c8fa8aa7df14aa75e95792beded272cbba994d3c7d28839fa0f7eb441b2b64ca"],"9f16eedde94d438fcec07e4f108f8be3b8e59a6987d3631b0955384062da0387":["data/f79611a405d6b582b1907bd5626191.bin",1300887,4194304,"f79611a405d6b582b1907bd562619104343af2ff738877bc761a4b8ee6a36e4e"],"b5585ae6b2400b19bab95eec124b2812b0a55e8db988cdddd423dd49a63ce093":["data/d92a62f96559c7924be373b8d2b6ac.bin",1180477,4194304,"d92a62f96559c7924be373b8d2b6acda19008751cd5b9278f96b0022a3451c0f"],"a3101966d2014efa72da5ea9f034900ffe9afda3f6b93f3403c168ef42ecf8c5":["data/f3bf2aea273586104c6e015ee85bac.bin",1088636,4194304,"f3bf2aea273586104c6e015ee85bac55598d58fbd144470cb5591ff2f935ef86"],"a63bad15bd2b566c28d04be29176ddda96f92372d4ba8607ae7dc3482f8f9a81":["data/5494cb8b18a86ee3a9d278fa6ffa06.bin",858057,4194304,"5494cb8b18a86ee3a9d278fa6ffa06a52c20247177e0e953b65a3536d340f711"],"e7617acaf89dbafc23b1216219f47b2901cd408899998a7980982bf179612c63":["data/44934dfadda1205a3211d3e15961a4.bin",792561,4194304,"44934dfadda1205a3211d3e15961a4b7225065269ec805a9c48c68d50454af85"],"464d7d4de7ba04e4ca38193f307f440aac3103f7e0921e1161faa3e75b7a9336":["data/9364555f9049e16c9e35153bc82f14.bin",957844,4194304,"9364555f9049e16c9e35153bc82f1427c9f2e37c47236a3b5261c03b0241f43b"],"27fbbaa32f79d877431f9e261024e8d2ac1199d3db67e9f40bd86b2a3bfb9f62":["data/05987b567f74e678ddaab74b3f368a.bin",778459,4194304,"05987b567f74e678ddaab74b3f368ad7645ab20b2f5e277d7d5efd6d8098b3f6"],"1dcfe016a821f4ece6152daf6ddd787ecb63901977706db2391b5a973018ba76":["data/ff663ff89c7f90ff728597d284f9a6.bin",1048349,4194304,"ff663ff89c7f90ff728597d284f9a628fc8e1313a11e1dd388a3d948e834c95d"],"8bc995bfecd22b919e4b6ae6af575d6d8269e22f8a9d7d7068fdc6e043b9f4b5":["data/339cf75e88533db529285719271876.bin",1383037,4194304,"339cf75e88533db529285719271876b357dad2c60793fe03842c03b14c85bc0d"],"d96282de2360d67e3fe8c119e1008f3b6cb6cf0743b99dc2bd8cf99e59eb5c8a":["data/855389e5ab068f7180cd5d53f8785c.bin",732314,1766018,"855389e5ab068f7180cd5d53f8785c2c86b5bfdb7ee0f6afc078cecca152af5e"]},"sums":{}}, config={"args":[],"canvasResizePolicy":0,"emscriptenPoolSize":8,"ensureCrossOriginIsolationHeaders":false,"executable":"index","experimentalVK":false,"fileSizes":{"index.pck":111189984,"index.wasm":39514754},"focusCanvas":true,"gdextensionLibs":[],"godotPoolSize":4};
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
  find('choice').textContent=(v==='auto'?'已自动选择':'正在使用')+screenType+'，资源约 '+mb(allBytes)+'。';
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
async function fetchPart(id){
  const [path,n,unpacked,hash]=plan.parts[id];
  for(let attempt=0;attempt<3;attempt++){
    const ctrl=new AbortController();
    let timer;
    function tick(){clearTimeout(timer);timer=setTimeout(()=>ctrl.abort(),50000)}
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
          updateN(path,pos,n);
        }
        if(pos!==n)throw new Error('Incomplete block '+path);
      }else b=new Uint8Array(await r.arrayBuffer());
      clearTimeout(timer);
      if(b.byteLength!==n || (window.crypto?.subtle && await digest(b)!==hash))throw new Error('Block verification '+path);
      let x=await inflate(b,unpacked);
      if(x.byteLength!==unpacked)throw new Error('Decode failed '+path);
      updateN(path,n,n);
      return x;
    }catch(err){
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
function load(file,tracker,raw){
 const which=file==='index.wasm'?'engine':profile;
 if(!rawDone.has(which)){
   const work=materialize(which,tracker).then(data=>{
     rawDone.delete(which);
     return raw?new Response(data,{headers:{'Content-Type':'application/wasm'}}):data;
   });
   rawDone.set(which,work);
 }
 return rawDone.get(which);
}
const bridge=window.BlueFeather={
  profile,load,turnScreen,measure:showFPS,
  quality:-1,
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
  const engine=new Engine(config);
  engine.startGame().catch(onFailed);
}
window.addEventListener('unhandledrejection',e=>{if(!ready && !stopped)onFailed(e.reason)});
try{launch()}catch(error){onFailed(error)}
})();
