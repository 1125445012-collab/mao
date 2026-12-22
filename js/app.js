const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],root=document.documentElement;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,PAL=['#F09A55','#F2C46D','#EF8F78','#9FA34F','#F6EADA'];
root.style.setProperty('--hero','url('+new URL(A.hero,location.href).href+')');
const dots=n=>'●'.repeat(n)+'○'.repeat(5-n),cl=v=>Math.max(0,Math.min(100,v));
/* breeds: k image, e 活動量, a 獨處力, s 掉毛, g 美容, z 花費倍率 */
const B={
'柴犬':{en:'SHIBA INU',k:'shiba',e:3,a:4,s:5,g:2,z:1,ac:'#D9822B',tag:'獨立、有主見',f:'很多柴犬比較獨立。小時候慢慢認識不同的人、狗狗和環境，長大比較不容易緊張。',n:{act:'常常不太黏人，但每天還是要出門散步，讓牠到處聞一聞。',alone:'通常比較能自己待在家，但太久沒人陪，可能會用咬東西或吠叫表示不開心。',care:'很多柴犬一年有兩次大量換毛，這時要常常幫牠梳毛。',cost:'中型犬的飼料和看醫生費用，比小型犬多一些。',train:'很聰明也很有主見。教牠時全家要用同一套規則，不用大聲罵。'}},
'柯基犬':{en:'CORGI',k:'corgi',e:4,a:3,s:5,g:2,z:1,ac:'#EBA13B',tag:'活潑、愛吃',f:'很多柯基聰明又有個性。小時候和年輕時好好教，長大會是很棒的夥伴。',n:{act:'腿短短但體力很好，每天都要出門散步。',alone:'最怕無聊。一個人在家時，要給牠玩具和動腦遊戲。',care:'身體長、腿短，要小心牠的背和關節，也不能讓牠變太胖。',cost:'花費不算太高，但要長期注意體重和關節健康。',train:'很多柯基很愛吃，用小零食獎勵學得很快；但零食給太多會變胖。'}},
'博美犬':{en:'POMERANIAN',k:'pom',e:3,a:2,s:4,g:3,z:.85,ac:'#E0A64D',tag:'警覺、精力旺盛',f:'身體小，通常很喜歡和人互動。小時候慢慢認識其他人和狗狗，長大比較不會緊張亂叫。',n:{act:'體型小但常常精力很多，在家玩還不夠，也需要出門散步。',alone:'有些博美一個人在家時，會用叫聲表示自己不安。',care:'毛又蓬又厚，很容易打結，每個禮拜都要梳毛。',cost:'小型犬平常花費比較少，但牙齒和膝蓋要定期檢查。',train:'有些博美比較愛叫，但也很愛學。小時候多認識人和狗狗，長大比較不容易緊張亂叫。'}},
'貴賓犬':{en:'POODLE',k:'poodle',e:4,a:2,s:1,g:5,z:.9,ac:'#8A4F36',tag:'聰明、需要美容',f:'通常很聰明、學得快，需要常常動腦，也要固定去美容。',n:{act:'需要運動，也需要玩動腦遊戲，只散步還不夠。',alone:'有些貴賓比較敏感，一個人待太久可能會緊張不安。',care:'不太掉毛但毛會一直長、容易打結，大約每 1 到 2 個月要修剪一次。',cost:'美容、看醫生和用品的錢，每個月都要算進去。',train:'通常學東西很快，所以壞習慣也可能學得很快，要從小教好。'}},
'馬爾濟斯':{en:'MALTESE',k:'maltese',e:2,a:1,s:2,g:5,z:.8,ac:'#CDBFA6',tag:'黏人、怕孤單',f:'運動量通常不大，很多馬爾濟斯很喜歡有人陪，一個人待太久可能會不安。',n:{act:'運動量不大，但每天還是要散步，這也是牠認識外面的時間。',alone:'很多馬爾濟斯不喜歡一個人在家。你出門後，牠可能會在門口等你。',care:'白毛容易有淚痕和髒污，要每天擦臉、定期洗澡梳毛。',cost:'吃得不多，飼料花費少，但美容和牙齒照顧不能省。',train:'很黏人又會撒嬌，教牠規矩時你要溫柔但堅持。'}},
'黃金獵犬':{en:'GOLDEN RETRIEVER',k:'golden',e:4,a:2,s:5,g:4,z:1.3,ac:'#E3A94E',tag:'親人、掉毛多',f:'很多黃金獵犬個性溫和、好教，每天需要很多運動和陪伴，花費也比較多。',n:{act:'需要很多運動。一天只出門一次不夠，牠會在家找事做。',alone:'通常很喜歡人，被留在家太久容易無聊、難過。',care:'毛又長又多，很會掉毛，每週都要梳毛，家裡和衣服上常常都是毛。',cost:'大型犬吃得多，藥量也跟體重有關，看醫生的錢通常比小型犬多。',train:'通常溫和好教，但小時候沒教好，可能會變成一隻很好動的大狗。'}},
'哈士奇':{en:'SIBERIAN HUSKY',k:'husky',e:5,a:2,s:5,g:3,z:1.3,ac:'#8E8F94',tag:'需要大量運動',f:'通常需要很多時間照顧，每天要很多運動，也要耐心訓練。',n:{act:'精力通常很多，很多哈士奇每天需要大約 2 小時的運動和活動。',alone:'被留在家太久，可能會挖洞、大聲嚎叫，甚至想跑出去。',care:'毛有兩層又很厚，換毛時家裡到處都是毛，要常常吸地。',cost:'大型犬又很愛動，飼料、用品和被咬壞東西的花費都不少。',train:'聰明又獨立，常常會試試看你的規則是不是真的，要有耐心、全家規則一致。'}},
'米克斯':{en:'MIXED BREED',k:'mutt',e:3,a:4,s:3,g:2,z:1,ac:'#6E6A66',tag:'個性各有不同',f:'每一隻的個性和外表都不一樣，很多正在收容所等一個不會放棄牠的家。',n:{act:'每一隻的運動量都不一樣，多觀察牠，比看標籤更準。',alone:'很多米克斯適應力很好，但每一隻過去的經歷不同，要慢慢讓牠有安全感。',care:'毛可能長也可能短，要依照牠的毛來照顧。',cost:'每一隻的健康狀況都不同，一樣要定期健康檢查，也要存一筆看醫生的錢。',train:'領養長大的米克斯已經有自己的習慣，要有耐心，每天用一樣的方式教。'}}};
const ST=[
/* v126 前置評估改成生活情境題（9–12 歲孩子答得出來）；選項的值（small/elevator…、1–4…）不變，配對與 30 天旁白照舊 */
{k:'home',t:'你家附近有可以散步的地方嗎？',s:'散步的地方',o:[['small','要走很遠才有','住公寓，附近多是馬路'],['elevator','走一下就有小公園','住大樓，要搭電梯出門'],['house','家門口就能走走','住透天厝，有巷子、空地'],['yard','家裡就有院子','附近也有地方散步']]},
{k:'athome',t:'放學後，你通常幾點回家？',s:'放學回家',o:[[1,'晚上 7 點以後','要上安親班或補習'],[2,'傍晚 5～6 點','回家後還要寫功課'],[3,'下午 4 點左右','放學就直接回家'],[4,'家裡一直有人在','爺爺奶奶或家長在家']]},
{k:'members',t:'家裡有哪些人可以一起幫忙？',s:'誰可以一起照顧？',o:[[1,'目前只有我想照顧','大人比較忙，還要再討論'],[2,'我和一位大人','例如爸媽或其他家人'],[3,'有兩位大人會幫忙','兄弟姊妹也可以一起'],[5,'一大家子','爺爺奶奶等家人也會幫忙']]},
{k:'outing',t:'如果全家要出遠門，誰可以照顧狗狗？',s:'出遠門的時候',o:[['low','有人可以照顧','帶牠一起去，或請親友幫忙'],['high','還沒想好','要再和家人討論，或找寵物旅館']]},
{k:'budget',t:'狗狗看醫生、買飼料的錢，會由誰準備？',s:'誰來準備錢',o:[[1,'還沒討論過','不知道家裡能不能負擔'],[2,'想用我的零用錢','可能不太夠，要再和大人討論'],[3,'大人會幫忙準備','每個月會留一些錢'],[4,'全家一起算好了','還多存了看醫生的錢']]},
{k:'name',t:'替牠取個名字',s:'配對完成，替牠取個名字吧。'}];
const SG=[['幼犬期・0–1 歲','一切都是第一次：牠在學你，你也在學牠。',8],['青年期・1–3 歲','牠的精力超多！要用耐心慢慢教牠規矩。',15],['成熟成犬期・3–8 歲','牠長大了，每天的照顧一樣都不能少。',22],['高齡期・8 歲以後','牠走得慢了，你的陪伴變得最重要。',30]];
const sg=d=>SG.findIndex(x=>d<=x[2]);
const TG={r_activity:'act',r_social:'act',e_chew:'act',r_pace:'act',r_alone:'alone',r_overtime:'alone',e_outing:'alone',r_longplan:'alone',r_family:'alone',e_itch:'care',r_appetite:'care',r_checkup:'care',e_medical:'cost',r_budget:'cost',e_supply:'cost',r_dinner:'train',r_safezone:'train',e_pee:'train',r_potty2:'train',e_noeat:'care',e_abnormal:'care',r_potty:'train',r_sit:'train',r_groom:'care',r_foodcheck:'care',r_shop:'cost',r_shed:'care',r_floor:'act'};
const f=x=>S.flags.includes(x);
const SC={r_alone:()=>S.pf.athome>=3?'你今天在家，但有一件不能中斷的事，{n}得獨自待在另一個房間。':'你得出門了。這是{n}第一次要獨自待在家好幾個小時。',
r_family:()=>S.pf.members==1?'所有事都是你一個人做，朋友問：「要不要找人輪流幫忙？」':'家人對牠的反應都不一樣：有人搶著抱，有人嫌掉毛，還有人不知道怎麼靠近牠。',
r_rota:()=>f('rota')?'照顧表貼在冰箱上兩個星期了，有幾格已經沒有人填。':'你發現，所有事情還是落在同一個人身上。'};
const E={r_potty:()=>({small:'小公寓沒有院子，每次出門都要下樓。',elevator:'要搭電梯才能出門，帶牠上廁所要算好時間。',yard:'有院子，但牠不會自己知道院子的哪一角才是廁所。'})[S.pf.home]||0,e_pee:()=>f('noPlan')?'前幾天你沒有幫牠選好固定的廁所，牠不知道哪裡才對。':f('outTrain')||f('padTrain')?'你已經幫牠選好固定的廁所，這次只是還在學。':0,e_supply:()=>f('impulseBuy')?'上次你買了很多玩具，卻忘了買飼料。':f('cheapBuy')?'之前買的便宜東西，比想的更快用完。':f('plannedBuy')?'你有寫購物清單，只是這次用得比想的多。':0,e_itch:()=>f('skipBath')?'上次你沒有幫牠洗澡，皮膚可能一直沒洗乾淨。':f('groomRoutine')?'你有固定幫牠洗澡，這次可能不是髒的關係。':0,e_noeat:()=>f('treats')?'這幾天你常用零食哄牠，牠就不想吃正餐了。':f('skipMeal')?'牠在新家吃飯，還不太放心。':0,e_abnormal:()=>f('skipCheckup')?'你沒有先帶牠做健康檢查，現在沒有以前的紀錄可以比較。':f('logHealth')?'你有記下牠吃多少、喝多少，可以幫獸醫找出原因。':S.health<60?'最近牠的身體越來越不好。':0,r_alone:()=>({1:'你平常很少在家，牠常常要自己待很久。',2:'你有一半的時間不在家，牠得學會等你。',3:'你有一半的時間不在家，牠得學會等你。',4:'你就在隔壁，但牠不懂為什麼不能進來。'})[S.pf.athome],
r_family:()=>S.pf.members==1?'家裡只有你一個人，沒有人能幫忙。':0,
r_activity:()=>S.pf.home=='yard'||S.pf.home=='house'?'有院子還是要散步：牠想和你一起出門聞一聞。':S.pf.home=='small'?'小公寓沒地方跑，牠的力氣只好用在咬家具上。':0,
r_social:()=>f('longAlone')?'第一次自己在家的經驗，讓牠遇到新的事情更害怕。':0,
r_overtime:()=>S.time<40?'你這個星期已經很累了。':0,
r_checkup:()=>S.health<70?'牠最近的身體時好時壞。':0,
r_rota:()=>S.family<40?'家人很少一起幫忙，大家開始覺得照顧牠是「你的事」。':0,
r_budget:()=>S.money<8000?'照顧狗狗的錢只剩 NT$'+S.money.toLocaleString()+'。':0,
e_chew:()=>f('longAlone')?'第一次自己在家太緊張，牠可能會咬東西讓自己好過一點。':f('unsafeHome')?'你一開始沒有把家裡危險的東西收好。':f('noWalk')||f('skipWalk')?'這幾天牠運動不夠，力氣只好用在咬沙發上。':0,
e_outing:()=>S.family>=50?'家人說：「這週我們可以幫忙。」':'你身邊沒有人可以馬上幫忙。',
e_medical:()=>f('insured')?'你之前買了寵物保險，可以幫忙付一部分。':f('reserve')?'你有存一筆急用的錢，這次不用花到家裡的生活費。':S.money<6000?'照顧狗狗的錢只剩 NT$'+S.money.toLocaleString()+'。':0,
r_longplan:()=>S.family<40?'你知道，身邊沒有太多人能幫忙。':0,
r_potty2:()=>f('fear')?'牠好像還記得被罵的那天，一做錯事就縮成一團。':0};
/* 純文字頁：[標題, 標籤, 犬種筆記類型, 內文] */
const TX={3:['第一個夜晚','陪伴','alone','半夜，{n}在窗邊的墊子上翻了個身。你假裝睡著，其實一直在聽牠的呼吸聲。才三天，家裡已經多了牠的聲音。'],
6:['鑰匙聲','迎接','alone','你一轉動鑰匙，{n}就從房間衝出來，在玄關轉了三圈。你放下包包，什麼也沒做，只是先蹲下來。'],
9:['雨天的腳印','日常','care','下雨天，地板上多了一排小小的腳印。你拿著抹布追過去，擦了一半，又停下來看。'],
12:['手機裡的相簿','紀錄','act','你滑開手機，相簿裡有一半是{n}。睡著的、歪頭的、打哈欠的。才十二天，你的手機裡幾乎都是牠。'],
15:['陌生人的問候','認識新朋友','train','路上有人彎下腰問：「牠幾歲啊？」你第一次用「我家的」介紹{n}。說出「我家的」那一刻，你覺得自己真的是牠的家人了。'],
17:['深夜的水聲','安心','care','深夜你聽見{n}喝水的聲音，一下一下的。你突然覺得好安心：知道牠在身邊，也是照顧的一部分。'],
20:['假日的睡過頭','作息','act','週末你想賴床，{n}把下巴靠在床邊看你。你嘆了口氣，起來穿鞋。你知道，牠不會因為你累了，就晚一點需要出門。'],
23:['窗邊的等待','陪伴','alone','你出門前，{n}坐在玄關看你穿鞋。回家時牠還在同一個位置。你不知道牠等了多久，只知道今天尾巴搖得特別用力。'],
27:['傍晚的散步','散步','act','傍晚的散步變慢了，{n}停在每一根電線桿前面。你沒有催牠。第 27 天，你懂了：陪伴不用做什麼大事，只要不趕時間。']};
/* 柴犬、柯基用 SVG 插圖。q 題目、t 純文字頁（data.js 的 t）、d 其他、z 最後、low 心情或健康低於 40、quiz 評估五題、main／card／face 配對大卡、小卡、背面與取名
   柴犬：shZ 趴睡、shP 趴著抬頭、shL 牽繩、shE 抓臉、shA 警覺、shS 低落　柯基：cgL 趴睡、cgS 坐著、cgW 奔跑、cgA 警覺、cgB 想一想（燈泡）、cgH 開心 */
const SVP={
shiba:{q:{r_dinner:'shS',r_safezone:'shA',e_noeat:'shS',r_potty:'shA',r_alone:'shS',e_pee:'shP',r_family:'shP',r_activity:'shP',r_social:'shL',e_chew:'shP',r_groom:'shE',r_overtime:'shL',r_longplan:'shS',r_shop:'shP',e_itch:'shE',r_checkup:'shA',r_appetite:'shS',r_pace:'shL',e_abnormal:'shZ',r_budget:'shP',e_medical:'shS',r_final:'shP',e_outing:'shS',e_supply:'shA'},t:{0:'shZ',4:'shL',5:'shZ',6:'shZ',7:'shZ'},d:'s2S',z:'s2Z',low:'shS',quiz:['shP','shE','shP','shL','shA','shP'],main:'shP',card:'shP',face:'shE'},
corgi:{q:{r_alone:'cgL',e_outing:'cgL',r_longplan:'cgB',e_abnormal:'cgL',r_appetite:'cgL',e_medical:'cgL',r_safezone:'cgA',r_potty:'cgA',r_checkup:'cgA',e_supply:'cgA',r_activity:'cgW',r_social:'cgW',r_pace:'cgW',e_chew:'cgW',r_budget:'cgB',r_shop:'cgB',r_final:'cgB',r_family:'cgH',r_groom:'cgH'},t:{0:'cgL',4:'cgW',5:'cgL',6:'cgL',7:'cgL'},d:'cgS',z:'cgL',low:'cgD',quiz:['cgS','cgB','cgS','cgW','cgA','cgB'],main:'cgS',card:'cgS',face:'cgH'},
/* v102 博美：pmW 側面站、pmS 坐、pmP 玩球、pmZ 睡床、pmH 握手（和家人互動）、pmA 生氣（心情或健康太低） */
pom:{q:{r_dinner:'pmA',r_safezone:'pmW',e_noeat:'pmA',r_potty:'pmW',r_alone:'pmA',e_pee:'pmS',r_family:'pmH',r_activity:'pmP',r_social:'pmA',e_chew:'pmP',r_groom:'pmS',r_overtime:'pmS',r_longplan:'pmA',r_shop:'pmW',e_itch:'pmA',r_checkup:'pmS',r_appetite:'pmA',r_pace:'pmS',e_abnormal:'pmZ',r_budget:'pmS',e_medical:'pmA',r_final:'pmS',e_outing:'pmA',e_supply:'pmS'},t:{0:'pmZ',4:'pmW',5:'pmZ',6:'pmZ',7:'pmZ'},d:'pmS',z:'pmZ',low:'pmA',quiz:['pmW','pmS','pmW','pmP','pmS','pmH'],main:'pmW',card:'pmW',face:'pmS'},
/* v109 黃金獵犬：gdS 坐、gdT 吐舌頭開心站、gdR 站著看、gdK 趴睡　馬爾濟斯：mtW 站、mtA 低落、mtZ 趴睡（只用在「一生」，評估和配對維持原本的圖） */
golden:{q:{},t:{0:'gdK',4:'gdT',5:'gdK',6:'gdK',7:'gdK'},d:'gdS',z:'gdK',low:'gdR',quiz:['gdR','gdS','gdR','gdT','gdS','gdS']},
maltese:{q:{},t:{0:'mtZ',4:'mtW',5:'mtZ',6:'mtZ',7:'mtZ'},d:'mtW',z:'mtZ',low:'mtA',quiz:['mtW','mtW','mtW','mtW','mtW','mtW']},
/* v122 米克斯：mxS 坐、mxT 歪頭站、mxH 吐舌頭開心站、mxZ 側躺睡　貴賓犬：pdS 吐舌頭坐、pdB 站著回頭看、pdR 站著抬頭、pdZ 趴睡（只用在「一生」） */
mutt:{q:{},t:{0:'mxZ',4:'mxH',5:'mxZ',6:'mxZ',7:'mxZ'},d:'mxS',z:'mxZ',low:'mxT',quiz:['mxT','mxS','mxT','mxH','mxS','mxS']},
poodle:{q:{},t:{0:'pdZ',4:'pdR',5:'pdZ',6:'pdZ',7:'pdZ'},d:'pdS',z:'pdZ',low:'pdB',quiz:['pdR','pdS','pdB','pdR','pdS','pdS']}},
/* SVG 在「一生」的高度（%）、半身圖（底邊貼齊畫面下緣）、原圖朝左要翻成朝右的 */
SVH={shiba_play:41,corgi_play:38,corgi_sleep:20,husky_play:43,shZ:22,shP:38,shL:57,shE:54,shA:54,shS:54,cgL:25,cgS:48,cgW:34,cgA:52,cgB:50,cgH:52,pmW:46,pmS:50,pmP:42,pmZ:28,pmH:44,pmA:54,gdS:50,gdT:44,gdR:44,gdK:17,mtW:44,mtA:40,mtZ:18,cgT:42,cgP:38,cgD:32,s2A:46,s2B:42,s2S:52,s2Z:19,mxS:50,mxT:42,mxH:48,mxZ:15,pdS:48,pdB:42,pdR:42,pdZ:16,shT:50,shH:34,shR:34,shRun:40,cgRun:36,pmRun:38,gdRun:42,mtRun:36,mxRun:37,pdRun:40},SVB=['shL','shE','shA','shS','cgA','cgB','cgH','pmA'],SVF=['shZ','shA','shS','cgL','cgS','cgW','cgA','cgB','pmW','pmS','pmP','pmZ','pmH','pmA'];
/* 其他六種狗：NPH 各姿態原圖高度（決定大小比例）、NPQ 題目→姿態、NPT 純文字頁→姿態 */
const NPH={mutt:{sleep:182,play:414,sad:396,stand:459,sit:463},golden:{sleep:194,play:394,sad:389,stand:444,sit:458},maltese:{sleep:202,play:393,sad:377,stand:407,sit:395},poodle:{sleep:216,play:374,sad:372,stand:449,sit:454},pom:{sleep:267,play:398,sad:394,stand:436,sit:445},husky:{sleep:231,stand:420,sit:422,walk:345,run:360}},
/* 個別犬種多出來的姿態：哈士奇的 walk 散步（跟柴犬牽繩圖用在同樣的題目） */
NPX={husky:{q:{r_social:'walk',r_overtime:'walk',r_pace:'walk'},t:{4:'walk'}}},
NPQ={r_dinner:'sad',r_safezone:'stand',e_noeat:'sad',r_potty:'stand',r_alone:'sad',e_pee:'sit',r_family:'sit',r_activity:'play',r_social:'sad',e_chew:'play',r_groom:'sit',r_overtime:'sit',r_longplan:'sad',r_shop:'stand',e_itch:'sad',r_checkup:'sit',r_appetite:'sad',r_pace:'sit',e_abnormal:'sleep',r_budget:'sit',e_medical:'sad',r_final:'sit',e_outing:'sad',e_supply:'sit'},
NPT={0:'sleep',1:'sit',2:'stand',3:'sit',4:'stand',5:'sleep',6:'sleep',7:'sleep'},
npose=(it,sn)=>{const k=B[S.b].k,v=SVP[k],T=it.t=='t'&&!it.id;if(v)return it.t=='f'?v.z:T?v.t[it.i]||v.d:v.q[it.id]||v.d;const x=NPX[k]||{q:{},t:{}};return k+'_'+(it.t=='f'?'sleep':T?x.t[it.i]||NPT[it.i]||'stand':x.q[it.id]||(k=='husky'?'':NPQ[it.id])||'stand')},
npLow=np=>{const k=B[S.b].k,v=SVP[k];return v?(np==v.z?np:v.low):np.endsWith('_sleep')?np:k+'_sleep'},
nph=(key,base)=>{if(SVH[key])return (base*SVH[key]/46).toFixed(1)+'%';const [k,p]=key.split('_');return (base*NPH[k][p]/NPH[k].stand).toFixed(1)+'%'};
const SCN={r_dinner:'dine',e_noeat:'dine',r_appetite:'dine',r_shop:'dine',r_groom:'bath',r_activity:'play',r_social:'park',r_pace:'park',r_overtime:'park',r_final:'park',e_itch:'clinic',r_checkup:'clinic',e_abnormal:'clinic',e_medical:'clinic'};
const EV=id=>D.q.find(x=>x.id==id);
/* v96 四種照顧類型：每種狗對應一套 30 天日曆（js/data.js 的 D.C4）。場景、狗狗動作跟著每一天的內容 */
const C4K=b=>{const C=D.C4||{};return Object.keys(C).find(k=>C[k].dogs.includes(b))};
if(D.C4){const PM={s:'stand',i:'sit',p:'play',z:'sleep',w:'stand'},SV={shiba:{s:'s2A',i:'s2S',p:'s2B',z:'s2Z',w:'shL'},mutt:{s:'mxT',i:'mxS',p:'mxH',z:'mxZ',w:'mxH'},poodle:{s:'pdB',i:'pdS',p:'pdR',z:'pdZ',w:'pdR'},corgi:{s:'cgT',i:'cgS',p:'cgP',z:'cgL',w:'cgW'},pom:{s:'pmW',i:'pmS',p:'pmP',z:'pmZ',w:'pmW'},golden:{s:'gdR',i:'gdS',p:'gdT',z:'gdK',w:'gdT'},maltese:{s:'mtW',i:'mtW',p:'mtW',z:'mtZ',w:'mtW'}};
Object.assign(SCN,D.C4S);Object.entries(D.C4P).forEach(([id,p])=>{NPQ[id]=PM[p];if(p=='w')NPX.husky.q[id]='walk';Object.keys(SV).forEach(k=>{if(SVP[k])SVP[k].q[id]=SV[k][p]})});
/* v124 依〈網頁四種日曆〉每一天的事件，逐天指定每種狗的插圖（第 1～30 天，用空白隔開）。
   哈士奇：stand 站、sit 坐、sleep 睡、walk 散步　黃金獵犬：gdR 站著看、gdT 吐舌頭（開心、喘氣）、gdS 坐、gdK 趴睡
   柴犬：shH 狗屋、s2A 站、s2B 回頭看、s2S 坐、shT 練習指令、shA 警覺、shS 害怕低落、shL 牽繩、shR 追球、shP 趴著等、shE 開心、s2Z 睡
   柯基：cgT 站、cgS 坐、cgA 警覺、cgB 想一想、cgW 奔跑、cgP 玩、cgD 不安、cgL 趴、cgH 開心
   貴賓：pdR 站、pdB 回頭看（身上的毛）、pdS 坐、pdZ 睡　馬爾濟斯：mtW 站、mtA 不舒服、mtZ 睡
   博美：pmH 和家人互動、pmS 坐、pmW 站、pom_stand 正面站、pmP 玩球、pmZ 睡狗床、pom_sleep 趴著、pmA 嚇到
   米克斯：mxT 歪頭看、mxS 坐、mxH 開心、mxZ 睡
   v142 同一種狗不連續兩天用同一張圖；柴犬、馬爾濟斯等缺少的動作（邀玩、坐、低落）用「狗狗姿態_去背」的同犬種插圖補上。
   v130 再對一次文件（120 天的事件名稱、敘述、背景都一致），調整 8 天的動作：黃金 D4 新環境、D14 在家找零食改站著看；哈士奇 D14 改站；
   貴賓 D11 外出回來、D15 整理好改站；馬爾濟斯 D6 例行看耳朵改站、D23 高齡不耐久站改不舒服；米克斯 D12 觀察便便改歪頭看 */
const C4D={
husky:'stand walk play stand walk sleep play sit walk stand run play walk stand sit stand walk run play sleep stand sit walk stand sit walk sit sleep stand sleep',
golden:'gdS gdR golden_play gdT gdR gdK golden_play gdS gdT gdR gdRun golden_play gdT gdR gdS gdT gdR gdRun golden_play gdK gdR gdS gdR gdT gdS gdR gdS gdK gdT gdK',
shiba:'shH s2B s2A s2S s2A shT shP s2B shRun s2A s2S shiba_play shZ shP shT s2A s2S s2B s2A shP s2B shT s2S s2A shH shT shZ s2B s2S s2Z',
corgi:'cgL cgT cgD cgS cgT cgS cgP cgT cgRun cgD cgS corgi_play cgD cgL cgP cgT cgP cgT cgRun cgD cgL cgS cgT cgD cgL cgS corgi_sleep cgT cgP cgL',
poodle:'pdR pdB pdS pdR pdS pdB pdR pdS pdB pdS pdR pdS pdB pdS poodle_play pdS pdB pdR pdB pdS pdR pdS pdZ pdB poodle_sad pdZ pdS pdB pdS pdZ',
maltese:'mtW maltese_sit mtW maltese_stand mtA maltese_sit mtW maltese_sit mtA maltese_sit maltese_stand maltese_sit mtW maltese_sit maltese_play mtW mtA maltese_sit mtW maltese_sit mtA maltese_sit mtZ mtW mtA mtZ maltese_sit mtA mtW mtZ',
pom:'pmH pmW pmS pom_stand pmZ pom_play pmH pmS pmW pmS pom_stand pmW pom_sleep pmZ pmS pmW pmRun pmH pom_sleep pmS pmW pmH pom_stand pmS pmW pmZ pmS pom_sleep pmH pmZ',
mutt:'mxT mxH mxS mxT mxZ mutt_play mxS mxT mxS mxH mxS mxT mutt_sad mxZ mxS mxH mxRun mxT mutt_sad mxS mxT mxS mxH mxS mxT mxZ mxS mxZ mxH mxZ'};
Object.entries(C4D).forEach(([k,s])=>{const b=Object.keys(B).find(n=>B[n].k==k),c=b&&D.C4[C4K(b)];if(!c)return;s.split(' ').forEach((p,i)=>{const id=c.ids[i];if(!id)return;if(SVP[k])SVP[k].q[id]=p;else NPX[k].q[id]=p})})}
/* v136 跑步插圖：用在狗狗會跑起來的那幾天（追球、接球、精力滿滿、到戶外、遇見其他狗狗、活動量），和評估第 4 題（遊戲區） */
{const RUN={husky:'run',golden:'gdRun',shiba:'shRun',corgi:'cgRun',pom:'pmRun',mutt:'mxRun',maltese:'mtRun',poodle:'pdRun'};
Object.entries(RUN).forEach(([k,p])=>{if(SVP[k])SVP[k].quiz[3]=p})}
/* v138「一生」不用半身圖（只有頭和胸口、像飄在日期列上），全部換成同一隻狗的全身插圖：
   先依當天任務指定，其餘（心情低落、其他事件）用 BFULL 對照。評估題、取名卡的半身圖不變。 */
{const BFULL={shA:'s2A',shL:'s2B',shS:'s2S',shE:'s2S',shF:'s2S',cgA:'cgT',cgB:'cgS',cgH:'cgP',pmA:'pmS'},
F=p=>BFULL[p]||p;
Object.entries(SVP).forEach(([k,v])=>{Object.keys(v.q).forEach(i=>v.q[i]=F(v.q[i]));Object.keys(v.t).forEach(i=>v.t[i]=F(v.t[i]));v.d=F(v.d);v.z=F(v.z);v.low=F(v.low)})}
let SEQ=[];
function shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
/* 學習脈絡：PRE 列出「要先學過哪幾件事，才會遇到這件事」。同一階段內仍隨機排序，但一定先教觀念、再出現問題。
   例：先「第一頓晚餐」學餵食 → 才會「突然不吃飯」；先「如廁訓練」→ 才會「隨地大小便」；先「陪伴與活動」→ 才會「咬壞家具」。 */
const PRE={e_noeat:['r_dinner'],e_pee:['r_potty'],e_chew:['r_activity'],r_social:['r_activity'],r_groom:['r_activity'],e_itch:['r_checkup'],r_longplan:['r_overtime'],e_abnormal:['r_appetite'],e_medical:['e_abnormal','r_budget']};
function tsort(a){const out=[],left=a.slice();while(left.length){const ok=left.filter(id=>!(PRE[id]||[]).some(p=>left.includes(p))),c=ok[Math.random()*ok.length|0];out.push(c);left.splice(left.indexOf(c),1)}return out}
/* v146 高齡期的年齡依犬種的大約壽命調整（原本每隻狗第 30 天都是 15 歲，和黃金獵犬 10–12、哈士奇和柯基 12–14 歲對不起來） */ let AG0;const AGM={'黃金獵犬':[8,8,9,9,10,10,11,12],'哈士奇':[8,9,10,11,12,12,13,14],'柯基犬':[8,9,10,11,12,12,13,14]}; function buildSeq(){AG0=AG0||AGE.slice();AG0.forEach((v,i)=>AGE[i]=v);(AGM[S.b]||[]).forEach((v,i)=>AGE[22+i]=v);const q=id=>({t:'q',id}),x=i=>({t:'t',i});
{const ck=C4K(S.b);if(ck){const c=D.C4[ck];S.c4=ck;SEQ=c.ids.map((id,i)=>D.C4T&&D.C4T[id]?{t:'t',id,x:D.C4T[id],d:i+1}:{t:'q',id,d:i+1});SEQ.push({t:'f',d:30});c.st.forEach((s,i)=>{SG[i][1]=s[1]});return}}
const ST=[{first:'r_dinner',q:['r_safezone','e_noeat','r_potty','r_alone','e_pee'],t:[0]},{q:['r_family','r_activity','r_social','e_chew','r_groom'],t:[1,3]},{q:['r_overtime','r_longplan','r_shop','e_itch','r_checkup'],t:[2,4]},{q:['r_appetite','r_pace','e_abnormal','r_budget','e_medical'],t:[5],last:'r_final'}];
const out=[];
ST.forEach(s=>{const cs=tsort(s.q).map(q);if(s.first)cs.unshift(q(s.first));if(s.last)cs.push(q(s.last));const n=cs.length,max=s.last?n-1:n,gaps=shuf(Array.from({length:max},(_,i)=>i+1)).slice(0,s.t.length).sort((a,b)=>a-b),ts=shuf(s.t);
 cs.forEach((c,i)=>{out.push(c);const g=gaps.indexOf(i+1);if(g>=0)out.push(x(ts[g]))})});
out.push(x(6));out.push(x(7));
SEQ=out.map((o,i)=>({...o,d:i+1}));SEQ.push({t:'f',d:30})}
const scene=d=>{const it=SEQ[S.pi]||{};if(it.t=='t')return (it.x||D.t[it.i]).sn||'home';const q=it.t=='q'?EV(it.id):null;return q?SCN[q.id]||'home':'home'};
const isSd=d=>{const it=SEQ[d-1],q=it&&it.t=='q'?EV(it.id):null;return !!q&&q.kind=='sudden'};
const AB={A:'飲食照護',B:'清潔護理',C:'運動陪伴',D:'情感陪伴',E:'環境與訓練',F:'醫療健康'};
const S={step:0,b:'柴犬',name:'',pf:{},ex:[]};
/* 知識學習紀錄（每天的小知識讀過沒、選對沒、必修課測驗）存在這台裝置（localStorage 'mpsLearn'），重新整理後仍保留。
   開始新的 30 天時會清空上一輪的學習紀錄；家庭任務、成就、聲音設定不會被清掉。 */
function lsave(){try{localStorage.setItem('mpsLearn',JSON.stringify({learn:S.learn||{},qz:S.qz||{}}))}catch(e){}}
try{const v=JSON.parse(localStorage.getItem('mpsLearn')||'{}')||{};S.learn=v.learn&&typeof v.learn=='object'?v.learn:{};S.qz=v.qz&&typeof v.qz=='object'?v.qz:{}}catch(e){}
/* v128 進度保存：小飼主證、五題評估、配對的狗狗和名字、30 天走到哪一天、每一題的選擇、狗狗的狀態數值，
   都自動存在這台裝置（localStorage 'mpsRun'）。不是用真實日期計算，所以隔幾天再來、漏掉幾天都不會重來。
   首頁和各階段都不放按鈕：只有下次打開網站時，彈出「歡迎回來」視窗（wbPop），可以接著玩、重新開始，或回頭看學過的小知識。
   ph：pf 評估中、match 配對中、play 30 天進行中、end 30 天走完 */
const RK='mpsRun',RUNK=['b','name','pf','ex','owner','reg','best','step','pi','day','happy','health','trust','stress','time','family','money','spent','bor','flags','ab','sud','sudT','sdDays','sdDone','sp'];
function rsave(ph){try{const o={v:1,ph,at:Date.now()};RUNK.forEach(k=>{o[k]=S[k]});o.hist=(S.hist||[]).map(h=>({d:h.d,id:h.e.id,i:h.e.options.indexOf(h.o)}));localStorage.setItem(RK,JSON.stringify(o))}catch(e){}}
function rload(){try{const o=JSON.parse(localStorage.getItem(RK)||'null');return o&&o.v==1&&B[o.b]&&o.reg?o:null}catch(e){return null}}
function rclear(){try{localStorage.removeItem(RK)}catch(e){}}
const wesc=s=>String(s==null?'':s).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'})[c]);
function resume(){const o=rload();if(!o)return cover();stopAll();RUNK.forEach(k=>{if(o[k]!==undefined)S[k]=o[k]});S.pf=S.pf||{};S.ex=S.ex||[];
S.hist=(o.hist||[]).map(h=>{const e=EV(h.id)||(D.s||[]).find(x=>x.id==h.id);return e&&e.options[h.i]?{d:h.d,e,o:e.options[h.i]}:null}).filter(Boolean);
if(o.ph=='play'||o.ph=='end'){buildSeq();S.pi=Math.max(0,Math.min(S.pi||0,SEQ.length-1));play(1);if(o.ph=='end'||SEQ[S.pi].t=='f')setTimeout(()=>farewell(),RM?0:400)}
else if(o.ph=='match')match(1);else setup()}
function wbPop(){const o=rload();if(!o||$('.wbk'))return;const nm=wesc(o.name),ow=wesc((o.owner||{}).n||'小飼主'),d=Math.min(o.day||1,30),
where=o.ph=='play'?`你和<b>${nm}</b>（${wesc(o.b)}）上次走到 <b>DAY ${String(d).padStart(2,'0')} / 30</b>・${SH[sg(d)]}`:o.ph=='end'?`你已經陪<b>${nm}</b>（${wesc(o.b)}）走完 30 天了，可以接著看回憶錄。`:o.ph=='match'?'上次你做完了評估，正在挑選最合拍的狗狗。':`上次你的評估做到第 ${(o.step||0)+1} 題。`,
kn=(o.hist||[]).map(h=>{const e=EV(h.id),k=D.k&&D.k[h.id],tx=k&&(k.key||k.why);return e&&tx?{d:h.d,t:String(e.title||'').replace(/\{n\}/g,o.name||'牠'),k:String(tx).replace(/\{n\}/g,o.name||'牠')}:null}).filter(Boolean).sort((x,y)=>x.d-y.d),
m=document.createElement('div');m.className='wbk';
m.innerHTML=`<div class="wbk-c" role="dialog" aria-modal="true" aria-labelledby="wbt"><img class="wbk-d" src="${A[B[o.b].k]}" alt=""><small>WELCOME BACK</small><h2 id="wbt">歡迎回來，${ow}！</h2><p class="wbk-s">${where}</p><p class="wbk-n">隔了幾天、漏掉幾天都沒關係，你的進度都幫你存好了。照顧狗狗本來就不會每天都完美，接著慢慢來就好。</p>${kn.length?`<details class="wbk-k"><summary>📖 回頭看看學過的小知識（${kn.length}）</summary><ol>${kn.map(x=>`<li><b>DAY ${String(x.d).padStart(2,'0')}・${wesc(x.t)}</b><span>${wesc(x.k)}</span></li>`).join('')}</ol></details>`:''}<div class="wbk-b"><button class="tr2" data-w="go">接著玩 →</button><button class="tr2 ol" data-w="new">重新開始</button></div></div>`;
const close=()=>{m.classList.add('out');setTimeout(()=>m.remove(),RM?0:220)};
m.addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b)return;if(b.dataset.w=='go'){close();resume()}else{rclear();close()}});
m.addEventListener('keydown',e=>{if(e.key=='Escape')close()});document.body.append(m);setTimeout(()=>{const b=$('[data-w="go"]',m);b&&b.focus()},60)}
const fill=t=>t.replace(/\{n\}/g,S.name);
/* particles */
const cv=$('#fx'),cx=cv.getContext('2d');let P=[],W,H;
const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener('resize',rs);
function burst(x,y,bad){for(let i=0;i<48;i++){const a=Math.random()*6.28,v=1+Math.random()*4;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5,l:1,d:.012+Math.random()*.012,r:1+Math.random()*2.6,c:bad?'#8A8580':PAL[i%5],g:.06})}}
function amb(){let x,y;const s=$('.stage,.scn');if(s){const r=s.getBoundingClientRect();if(r.bottom<0||r.top>H)return;x=r.left+r.width*(.1+.8*Math.random());y=r.top+r.height*(.3+.7*Math.random())}else if($('.cover')){x=Math.random()*W;y=H*(.4+.6*Math.random())}else return;
P.push({x,y,vx:(Math.random()-.5)*.3,vy:-.3-Math.random()*.6,l:1,d:.006,r:.8+Math.random()*2,c:PAL[Math.random()*4|0],g:0})}
(function loop(){cx.clearRect(0,0,W,H);if(!RM&&P.length<260&&Math.random()<.5*(S.sp||1))amb();P=P.filter(p=>p.l>0);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.l-=p.d;cx.globalAlpha=Math.max(0,p.l)*.85;cx.fillStyle=p.c;cx.fillRect(p.x,p.y,p.r,p.r)}requestAnimationFrame(loop)})();
/* screens */
const app=$('#app'),dogH=()=>`<div class="blob"></div><div class="glt" aria-hidden="true"></div><div class="gst" id="gst" aria-live="polite"></div><div class="dogw" id="dw"><img class="dog" src="${A[B[S.b].k]}" alt="${S.b}"></div>`;
const trt=()=>{const b=B[S.b];return [['活動量',b.e],['自己在家',b.a],['掉毛',b.s],['美容',b.g]].map(([k,v])=>`<div>${k}<i>${dots(v)}</i></div>`).join('')+`<p>${S.b}・${b.tag}</p>`};
const COVBG=`<svg class="bgs" viewBox="0 0 2068 1002" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FDE2B5"/><stop offset="1" stop-color="#F8C58A"/></linearGradient><linearGradient id="gb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F07F1F"/><stop offset=".6" stop-color="#F39A62"/><stop offset="1" stop-color="#F2A08F"/></linearGradient></defs><rect width="2068" height="1002" fill="url(#gs)"/><polygon points="0,0 700,0 380,520 0,380" fill="#FCD9A2" opacity=".6"/><polygon points="700,0 1500,0 1100,420 760,520" fill="#F9C98C" opacity=".5"/><polygon points="1500,0 2068,0 2068,520 1300,640" fill="#F7BA7C" opacity=".45"/><polygon points="360,360 650,210 1010,185 1290,330 1230,540 930,650 570,620 330,500" fill="url(#gb)"/><polygon points="650,210 1010,185 900,380" fill="#F6A25A" opacity=".5"/><polygon points="360,360 650,210 700,420 330,500" fill="#F07F22" opacity=".4"/><polygon points="1010,185 1290,330 1100,430" fill="#F4A98A" opacity=".5"/><polygon points="1100,720 1380,560 1650,660 1900,520 2068,600 2068,860 1100,860" fill="#B2A858"/><polygon points="1500,760 1800,640 2068,720 2068,900 1500,900" fill="#9CA155"/><polygon points="640,820 900,690 1180,780 1420,700 1500,860 640,900" fill="#A6AC5C"/><polygon points="0,880 2068,740 2068,1002 0,1002" fill="#F7D09B"/><polygon points="400,940 2068,820 2068,1002 300,1002" fill="#F3C48A" opacity=".7"/><polygon points="0,560 140,440 330,600 560,760 0,1002" fill="#A5A956"/><polygon points="0,800 300,660 640,860 460,1002 0,1002" fill="#8D9944"/><polygon points="0,560 140,440 200,640 0,760" fill="#7F8E3C"/><polygon points="20,560 40,560 36,720 24,720" fill="#8B6B3E"/><polygon points="0,470 60,430 100,500 50,560 0,540" fill="#6F8A3A"/></svg>`,CLD=`<svg viewBox="0 0 200 80" aria-hidden="true"><polygon points="10,70 40,34 82,22 112,38 152,28 190,70" fill="#FFF4E2"/><polygon points="40,34 82,22 76,70 10,70" fill="#F8E7CC"/><polygon points="112,38 152,28 190,70 120,70" fill="#EFD9B8"/></svg>`;
/* 封面物件 [代號, 素材, x, y, 寬, 高, 動態類型]（座標以 2576×1248 的封面為準，位置對照封面設計圖）
   五個小物件沿著一條「由遠到近」的路線平均排開：水碗（左上最遠）→ 飼料袋 → 睡墊 → 項圈（最下面）→ 房子（前景），避開標題、開始按鈕、哈士奇和日曆。
   近大遠小：越上面＝越遠＝越小（水碗、掛在遠處的日曆），越下面＝越近＝越大（項圈、房子、最前面的哈士奇）；只改大小，中心點不變（房子、哈士奇底部貼地，日曆上緣不變） */
const CVO=[['house','cvHouse',610,895,381,274,'hse'],['bowl','cvBowl',166,139,334,139,'fl'],['bag','cvBag',92,483,262,283,'fl'],['bed','cvBed',318,776,320,192,'fl'],['collar','cvCollar',255,1051,204,152,'fl'],['ttK','cvTK',499,394,1153,321,'ttl'],['ttG','cvTG',499,394,1153,321,'ttl'],['pgC','cvC',1762,219,176,178,'fl'],['pgB','cvB',1921,108,169,86,'fl'],['pgA','cvA',1553,-44,322,172,'fl'],['dog','cvDog',1706,133,832,1115,'dgo'],['cal','cvCal',2103,-48,524,513,'calo']];
/* 每個物件的「距離」：0＝很遠、1＝最近（目前只記錄在 --dp，動態幅度維持原本的樣子） */
const CVD={bowl:.3,bag:.55,bed:.75,collar:1,house:.9,ttK:.18,ttG:.22,pgA:.45,pgB:.5,pgC:.4,dog:.85,cal:.3};
let CVA=[],CVT=[];
function cvStop(){CVA.forEach(a=>{try{a.cancel()}catch(e){}});CVA=[];CVT.forEach(clearTimeout);CVT=[]}
/* 封面物件的對齊點 [左右,上下]：背景鋪滿視窗時，狗和房子貼地、日曆貼上緣，其他以中心對齊 */
const CVX=k=>k=='dog'||k=='house'?[.5,1]:k=='cal'?[.5,0]:k=='pgC'?[.1,0]:[.5,.5];
function cover(){S.step=0;S.reg=0;S.owner=null;const rg=$('.rgm');if(rg)rg.remove();S.kseen={};S.b='柴犬';cvStop();window.bgmRestart&&bgmRestart();
const cvh=CVO.map(([k,a,x,y,w,h,c],i)=>`<div class="cvo ${c} ${k=='dog'?'':''}" data-k="${k}" style="left:calc(${x+w*CVX(k)[0]}/2576*100cqw - ${w*CVX(k)[0]}*var(--s));top:calc(${y+h*CVX(k)[1]}/1248*100cqh - ${h*CVX(k)[1]}*var(--s));width:calc(${w}*var(--s));--s:var(${c=='ttl'?'--k':'--u'});--t:${(4.4+i*.37%2.6).toFixed(2)}s;--l:${(-i*.7).toFixed(1)}s;--dy:${i%2?-2.4:-3.2}%;--r0:${i%2?-1.2:1}deg;--r1:${i%2?1:-1.2}deg;--dp:${CVD[k]||.5}"><div class="cvi"><img src="${A[a]}" alt="" draggable="false"></div></div>`).join('');
app.innerHTML=`<section class="cvf" id="cv">${nav(-1)}<div class="hs" id="hs"><div class="cam" id="cam"><img class="hbg" src="${A.cvBg}" alt="毛²評估所">${cvh}</div></div><div class="cmf"><h1 class="cmh2">領養前，<br>先過 <em>30</em> 天。</h1><p class="cms2"><b>30 DAYS</b>先認識自己，再找到最合拍的狗狗，<br>陪牠過 30 天。你準備好當小飼主了嗎？</p><div class="cmb"><button class="go" data-a="start">開始體驗</button></div></div><p class="chint"><i></i>這 30 天，會帶你走過狗狗從小狗到老狗的一生。<br>每一天代表牠一生中的一個片段（不是真的 30 天就長大），等你來幫牠決定！</p><div class="rwf">${Object.values(B).map(b=>`<img src="${A[b.k]}" alt="">`).join('')}</div></section>`;scrollTo(0,0);cvPlay()}
function cvPlay(){const cv=$('#cv'),hs=$('#hs'),cam=$('#cam');if(!hs)return;
const fin=()=>{cvStop();cv.classList.add('idle','cta')};
if(RM||matchMedia('(prefers-reduced-motion:reduce)').matches){fin();return}
const kx=hs.clientWidth/2576,ky=hs.clientHeight/1248,k=Math.min((kx+ky)/2,1.1*Math.min(kx,ky)),q=n=>hs.querySelector('[data-k="'+n+'"]'),I=n=>q(n).firstElementChild;
const an=(el,kf,o)=>{const a=el.animate(kf,Object.assign({fill:'both',easing:'linear'},o));CVA.push(a);return a};
const OUT=t=>1-Math.pow(1-t,3),px=v=>(v*k).toFixed(1)+'px';
// v134: start with the house filling the screen; it spits out the items while the camera pulls back
const S0=2.4,cx=.32,cy=.78;
an(cam,[{transform:`translate(${(.5-S0*cx)*100}%,${(.5-S0*cy)*100}%) scale(${S0})`},{transform:`translate(${(.5-S0*cx)*100}%,${(.5-S0*cy)*100}%) scale(${S0})`,offset:.12},{transform:'translate(0,0) scale(1)'}],{delay:500,duration:4300,easing:'cubic-bezier(.45,0,.25,1)'});
// house pops in, then squashes before each spit
an(q('house'),[{transform:'scale(.4)',opacity:0},{transform:'scale(1.1,.94)',opacity:1,offset:.55},{transform:'scale(.97,1.04)',offset:.78},{transform:'scale(1)',opacity:1}],{duration:800,easing:'ease-out'});
const SP=[['bag',900],['collar',1450],['bowl',2000],['cal',2550],['bed',3100]];
SP.forEach(([n,t])=>an(q('house'),[{transform:'scale(1)'},{transform:'scale(1.07,.9)',offset:.4},{transform:'scale(.95,1.08)',offset:.72},{transform:'scale(1)'}],{delay:t-250,duration:520,easing:'ease-in-out',fill:'none'}));
// spit out items from the door, each flies in an arc to its place in the reference picture
const pos=n=>CVO.find(c=>c[0]==n).slice(2,6),HS=pos('house'),DX=HS[0]+HS[2]*.675,DY=HS[1]+HS[3]*.653,fly=(n,t0,dur,arc,rot)=>{const [x,y,w,h]=pos(n),fx=(DX-(x+w/2))*kx/k,fy=(DY-(y+h/2))*ky/k,kf=[];
for(let i=0;i<=18;i++){const t=i/18,e=OUT(t),sc=e<.55?.4+.85*(e/.55):1.25-.25*((e-.55)/.45);
kf.push({offset:t,opacity:t<.04?0:1,transform:`translate(${px(fx*(1-e))},${px(fy*(1-e)-arc*4*e*(1-e))}) rotate(${(rot*(1-e)).toFixed(1)}deg) scale(${sc.toFixed(3)})`})}
an(q(n),kf,{delay:t0,duration:dur,easing:'cubic-bezier(.3,.1,.5,1)'});
an(q(n),[{transform:'scale(1,1)'},{transform:'scale(1.1,.88)',offset:.35},{transform:'scale(.97,1.05)',offset:.7},{transform:'scale(1,1)'}],{delay:t0+dur,duration:420,easing:'ease-out',fill:'none'})};
fly('bag',900,1300,380,-240);fly('collar',1450,1000,220,-300);fly('bowl',2000,1400,460,220);fly('cal',2550,1700,620,-200);fly('bed',3100,1100,280,260);
// loose sheets flip out of the calendar once it has landed
const CC=pos('cal'),CX0=CC[0]+CC[2]*.45,CY0=CC[1]+CC[3]*.45,flip=(n,t0,rx,ry)=>{const [x,y,w,h]=pos(n),fx=(CX0-(x+w/2))*kx/k,fy=(CY0-(y+h/2))*ky/k;
an(q(n),[{opacity:0,transform:`translate(${px(fx)},${px(fy)}) perspective(800px) rotateX(0) rotateY(0) rotate(0) scale(.25)`},{opacity:1,offset:.12},{opacity:1,transform:`translate(${px(fx*.35)},${px(fy*.35-70)}) perspective(800px) rotateX(${rx*.5}deg) rotateY(${ry*.5}deg) rotate(-90deg) scale(.7)`,offset:.5},{opacity:1,transform:'translate(0,0) perspective(800px) rotateX(0) rotateY(0) rotate(0) scale(1)'}],{delay:t0,duration:1100,easing:'cubic-bezier(.25,.6,.3,1)'})};
flip('pgB',4300,-540,180);flip('pgA',4450,540,-200);flip('pgC',4600,-360,360);
// husky trots in from beyond the right edge
const dg=[],N=44;for(let i=0;i<=N;i++){const t=i/N;dg.push({offset:t,transform:`translateY(${px(-28*Math.abs(Math.sin(Math.PI*6*t))*(1-t*.6))}) rotate(${(-3.5*(1-t)).toFixed(2)}deg)`})}
an(q('dog'),[{transform:`translateX(${px((2576-1706+60)*kx/k)})`},{transform:'translateX(0)'}],{delay:4900,duration:1600,easing:'cubic-bezier(.15,.55,.3,1)'});
an(I('dog'),dg,{delay:4900,duration:1600});
an(q('dog'),[{transform:'scale(1,1)'},{transform:'scale(1.03,.96)',offset:.4},{transform:'scale(.995,1.015)',offset:.75},{transform:'scale(1,1)'}],{delay:6500,duration:450,easing:'ease-out',fill:'none'});
// once everything is in place, the title glides in from the left and is revealed smoothly left to right
const CL=[{opacity:0,clipPath:'inset(-30% 100% -30% -5%)',transform:`translateX(${px(-160*kx/k)})`},{opacity:1,offset:.25},{opacity:1,clipPath:'inset(-30% 0% -30% -5%)',transform:'translateX(0)'}];
['ttK','ttG'].forEach(n=>an(q(n),CL,{delay:6900,duration:1200,easing:'cubic-bezier(.22,.8,.3,1)'}));
CVT.push(setTimeout(()=>cv.classList.add('cta'),8100),setTimeout(fin,8700));
hs.onclick=()=>{if(!cv.classList.contains('idle'))fin()}}
let ITM=[];
function intro(x,y){if($('.intro'))return;if(RM)return setup();ITM.forEach(clearTimeout);ITM=[];const T=[1900,2600,1500],o=document.createElement('div');o.className='intro';o.style.cssText=`--x:${x}px;--y:${y}px`;
o.innerHTML=`<div class="sn"><small>毛²評估所　A 30-DAY DOG TRIAL</small><h2>養一隻狗，</h2><h2 class="lt">不是一個決定。</h2></div><div class="sn"><h2>而是接下來，</h2><h2 class="lt">每一天的選擇。</h2><p>先看清自己的生活，遇見最合拍的牠，<br>再用 30 天的日曆，試著照顧牠。</p><div class="ir">${ICO.map(k=>`<img src="${A['ic_'+B[k].k]}" alt="">`).join('')}</div></div><div class="sn"><h2 class="wh">先從你的家開始。</h2><span class="ar2">01 · LIVING SPACE ↓</span></div><div class="ib"><i></i></div>`;
document.body.append(o);burst(x,y);const sn=$$('.sn',o);let k=-1,done=0;
const end=()=>{if(done)return;done=1;ITM.forEach(clearTimeout);setup();o.classList.add('out');setTimeout(()=>o.remove(),900)},
go=()=>{if(done)return;k++;if(k>=sn.length)return end();sn.forEach((s,i)=>s.classList.toggle('on',i==k));$('.ib i',o).style.width=(k+1)/sn.length*100+'%';burst(innerWidth/2,innerHeight/2);ITM.push(setTimeout(go,T[k]))};
o.onclick=()=>{ITM.forEach(clearTimeout);go()};ITM.push(setTimeout(go,650))}
const EB=['🌳 散步的地方','⏰ 放學回家','👨‍👩‍👧 家人','🧳 出遠門','💰 誰來準備錢','🐶 取名字'],SUBT=['狗狗每天都要出門散步、聞一聞。沒有標準答案，選最像你家的就好！','很多狗狗不喜歡長時間自己在家。想想你平常放學後的作息。','照顧狗狗是全家人的事，不是你一個人的工作。這題可以問問家人。','過年回老家、全家去旅行時，狗狗也需要有人照顧。可以和家人一起想想看。','養一隻狗，每個月大約要花 3,000～8,000 元（體型和健康不同，花費也不同）。這筆錢要由大人準備，可以和家人一起回答喔！','配對完成，替牠取個名字吧。'];
const ws=(x,y0,n,c=2)=>Array.from({length:n*c},(_,i)=>`<rect x="${x+(i%c)*13}" y="${y0+(i/c|0)*13}" width="8" height="7" fill="#fff"/>`).join('');
const clk=f=>{const a=f*6.2832;return `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="42" fill="#E8DCC4" stroke="#16262F" stroke-width="3"/>${f>=1?'<circle cx="60" cy="60" r="42" fill="#E8A058"/>':`<path d="M60 60 L60 18 A42 42 0 ${f>.5?1:0} 1 ${60+42*Math.sin(a)} ${60-42*Math.cos(a)} Z" fill="#E8A058"/>`}<circle cx="60" cy="60" r="42" fill="none" stroke="#16262F" stroke-width="3"/><rect x="58" y="10" width="4" height="8" fill="#16262F"/></svg>`};
const fg=(x,h,c)=>`<circle cx="${x}" cy="${100-h-10}" r="8" fill="${c}"/><rect x="${x-9}" y="${100-h}" width="18" height="${h}" rx="9" fill="${c}"/>`,svg=b=>`<svg viewBox="0 0 120 120" aria-hidden="true">${b}</svg>`;
const house=(dx,s)=>`<polygon points="${24+dx},66 ${60+dx},66 ${60+dx},102 ${24+dx},102" fill="#F0C48C"/><polygon points="${60+dx},66 ${80+dx},58 ${80+dx},94 ${60+dx},102" fill="#E8A058"/><polygon points="${18+dx},66 ${42+dx},36 ${66+dx},66" fill="#E07A2E"/><polygon points="${42+dx},36 ${86+dx},56 ${80+dx},58 ${66+dx},66" fill="#C65A1E"/><rect x="${36+dx}" y="84" width="10" height="18" fill="#16262F"/><rect x="${30+dx}" y="72" width="7" height="7" fill="#fff"/><rect x="${46+dx}" y="72" width="7" height="7" fill="#fff"/>`;
const oct=n=>{const V=k=>[60+46*Math.sin(k*Math.PI/4),62-46*Math.cos(k*Math.PI/4)];let s='';for(let k=0;k<8;k++){const a=V(k),b=V(k+1);s+=`<polygon points="60,62 ${a[0].toFixed(1)},${a[1].toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)}" fill="${k<n?(k%2?'#E8A058':'#DE7228'):(k%2?'#D9CBB2':'#E4D9C4')}"/>`}return svg(s+'<polygon points="57,62 60,24 63,62" fill="#16262F"/><polygon points="60,56 65,59 65,65 60,68 55,65 55,59" fill="#16262F"/>')};
const pp=(x,s,c1,c2)=>{const W=28*s,T=17*s,H=35*s,y=104-H,r=9.5*s,cy=y-4-r,h=.866*r;return `<polygon points="${x},${cy-r} ${x+h},${cy-r/2} ${x+h},${cy+r/2} ${x},${cy+r} ${x-h},${cy+r/2} ${x-h},${cy-r/2}" fill="${c1}"/><polygon points="${x-T/2},${y} ${x},${y} ${x},104 ${x-W/2},104" fill="${c1}"/><polygon points="${x},${y} ${x+T/2},${y} ${x+W/2},104 ${x},104" fill="${c2}"/>`};
const OR=['#DE7228','#C2652A'],SL=['#62767E','#51636A'],LO=['#E8A058','#CF8F50'],GB=['#8E9EA3','#7B8A8F'];
const BC=n=>{let o='';for(let i=0;i<n;i++){const y=96-i*17;o+=`<polygon points="22,${y} 60,${y+10} 60,${y+1} 22,${y-9}" fill="#CF8F50"/><polygon points="98,${y} 60,${y+10} 60,${y+1} 98,${y-9}" fill="#DE7228"/><polygon points="22,${y-9} 60,${y-19} 98,${y-9} 60,${y+1}" fill="#F0C48C"/>`}return o};
const SQ=c=>c.map((x,i)=>{const px=24+(i%2)*38,py=24+(i/2|0)*38;return x?`<polygon points="${px},${py} ${px+34},${py} ${px+34},${py+34} ${px},${py+34}" fill="${x}"/><polygon points="${px+27},${py} ${px+34},${py} ${px+34},${py+34} ${px+27},${py+34}" fill="rgba(0,0,0,.12)"/>`:`<polygon points="${px+2},${py+2} ${px+32},${py+2} ${px+32},${py+32} ${px+2},${py+32}" fill="none" stroke="#8E9EA3" stroke-width="2.5" stroke-dasharray="5 4"/>`}).join('');
/* v126 情境題的插圖：時鐘（指針＋太陽／夕陽／月亮）、行李箱、對話框、存錢筒 */
const hk=(h,m,b)=>{const P=(a,l)=>[(60+l*Math.sin(a)).toFixed(1),(64-l*Math.cos(a)).toFixed(1)],ha=((h%12)+m/60)*Math.PI/6,ma=m*Math.PI/30,H=P(ha,19),M=P(ma,29);return svg(`<circle cx="60" cy="64" r="40" fill="#FFF7EC" stroke="#16262F" stroke-width="4"/>${Array.from({length:12},(_,i)=>{const q=P(i*Math.PI/6,33);return `<circle cx="${q[0]}" cy="${q[1]}" r="${i%3?1.8:3}" fill="#16262F"/>`}).join('')}<path d="M60 64L${H[0]} ${H[1]}" stroke="#DE7228" stroke-width="7" stroke-linecap="round"/><path d="M60 64L${M[0]} ${M[1]}" stroke="#16262F" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="64" r="5" fill="#16262F"/>`+b)};
const SUN=`<circle cx="99" cy="21" r="9" fill="#F3B15E"/>${Array.from({length:8},(_,k)=>{const a=k*Math.PI/4;return `<path d="M${(99+13*Math.sin(a)).toFixed(1)} ${(21-13*Math.cos(a)).toFixed(1)}L${(99+18*Math.sin(a)).toFixed(1)} ${(21-18*Math.cos(a)).toFixed(1)}" stroke="#F3B15E" stroke-width="3" stroke-linecap="round"/>`}).join('')}`,
DUSK='<path d="M84 28A14 14 0 0 1 112 28Z" fill="#E07A2E"/><rect x="80" y="28" width="36" height="4" rx="2" fill="#C65A1E"/>',
MOON='<circle cx="99" cy="21" r="16" fill="#1E3440"/><circle cx="97" cy="22" r="9" fill="#F6C46E"/><circle cx="102" cy="18" r="8" fill="#1E3440"/>';
const CASE='<rect x="16" y="46" width="66" height="54" rx="9" fill="#DE7228"/><rect x="35" y="33" width="28" height="16" rx="6" fill="none" stroke="#16262F" stroke-width="5"/><rect x="16" y="64" width="66" height="7" fill="#C2652A"/><circle cx="30" cy="102" r="4" fill="#16262F"/><circle cx="68" cy="102" r="4" fill="#16262F"/>',
QM=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="17" fill="${c}"/><text x="${x}" y="${y+9}" text-anchor="middle" font-size="26" font-weight="700" fill="#fff" font-family="sans-serif">?</text>`,
OK='<circle cx="94" cy="88" r="17" fill="#4A8659"/><path d="M85 88l6 7 12-13" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
COIN=(x,y)=>`<circle cx="${x}" cy="${y}" r="12" fill="#F3B15E" stroke="#CF8F50" stroke-width="3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="700" fill="#9A5A1E" font-family="sans-serif">$</text>`,
TREE=(x,y)=>`<rect x="${x-2}" y="${y}" width="5" height="14" fill="#5F7A3A"/><circle cx="${x}" cy="${y-4}" r="11" fill="#7C9A68"/>`;
const IC={budget:{1:svg('<path d="M14 22h80a10 10 0 0 1 10 10v42a10 10 0 0 1-10 10H50L30 102V84H14A10 10 0 0 1 4 74V32a10 10 0 0 1 10-10z" fill="#E4D9C4"/>'+QM(54,53,'#8E9EA3')),2:svg('<ellipse cx="56" cy="76" rx="40" ry="27" fill="#E8A3A0"/><polygon points="30,56 36,38 48,52" fill="#D9837F"/><ellipse cx="96" cy="74" rx="8" ry="10" fill="#D9837F"/><circle cx="76" cy="66" r="3.5" fill="#16262F"/><rect x="44" y="49" width="22" height="5" rx="2.5" fill="#9E5A57"/><rect x="30" y="96" width="9" height="12" fill="#D9837F"/><rect x="70" y="96" width="9" height="12" fill="#D9837F"/>'+COIN(55,26)),3:svg(pp(36,1.15,...OR)+pp(72,1.15,...SL)+COIN(96,34)),4:svg('<rect x="14" y="20" width="62" height="86" rx="6" fill="#F0C48C"/><rect x="32" y="14" width="26" height="12" rx="4" fill="#62767E"/>'+[44,64,84].map(y=>`<path d="M23 ${y}l5 5 9-10" stroke="#4A8659" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="42" y="${y-2}" width="26" height="5" rx="2.5" fill="#CF8F50"/>`).join('')+BC(2).replace(/(\d+),(\d+)/g,(m,x,y)=>`${+x*.6+48},${+y*.6+44}`))},share:{1:svg(SQ(['#DE7228','#DE7228','#DE7228','#DE7228'])),2:svg(SQ(['#DE7228','#62767E','#DE7228','#62767E'])),3:svg(SQ(['#DE7228','#62767E','#E8A058','#DE7228'])),4:svg(SQ(['#DE7228','#62767E','#E8A058',null]))},home:{small:svg('<polygon points="20,58 62,58 62,106 20,106" fill="#E8A058"/><polygon points="62,58 98,44 98,92 62,106" fill="#D9722A"/><polygon points="20,58 56,44 98,44 62,58" fill="#F0C48C"/><rect x="42" y="84" width="12" height="22" fill="#16262F"/><rect x="26" y="66" width="11" height="9" fill="#fff"/><rect x="43" y="66" width="11" height="9" fill="#fff"/><rect x="26" y="82" width="11" height="9" fill="#fff"/><rect x="0" y="106" width="120" height="12" fill="#62767E"/><rect x="8" y="111" width="14" height="3" fill="#fff"/><rect x="40" y="111" width="14" height="3" fill="#fff"/><rect x="72" y="111" width="14" height="3" fill="#fff"/><rect x="104" y="111" width="14" height="3" fill="#fff"/>'),
elevator:svg('<polygon points="22,26 56,26 56,108 22,108" fill="#8CA0AA"/><polygon points="56,26 80,14 80,96 56,108" fill="#5F7685"/><polygon points="22,26 46,14 80,14 56,26" fill="#D8CDB4"/>'+ws(28,34,6)+'<polygon points="70,108 120,96 120,112 70,114" fill="#A3B987"/>'+TREE(102,86)),
house:svg('<polygon points="34,64 76,64 76,108 34,108" fill="#F0C48C"/><polygon points="76,64 98,56 98,100 76,108" fill="#E8A058"/><polygon points="26,64 55,30 84,64" fill="#E07A2E"/><polygon points="55,30 104,52 98,56 84,64" fill="#C65A1E"/><rect x="50" y="84" width="12" height="24" fill="#16262F"/><rect x="40" y="70" width="8" height="8" fill="#fff"/><rect x="62" y="70" width="8" height="8" fill="#fff"/><polygon points="50,108 62,108 74,118 38,118" fill="#E4D9C4"/>'+TREE(14,94)),
yard:svg('<polygon points="4,98 100,98 116,110 14,110" fill="#A3B987"/>'+house(0)+'<polygon points="96,100 104,56 112,100" fill="#5F7A3A"/><polygon points="96,100 104,56 104,100" fill="#7C9A68"/>')},
athome:{1:hk(7,30,MOON),2:hk(5,30,DUSK),3:hk(4,0,SUN),4:svg(house(-8)+pp(98,.95,...OR)+'<path d="M98 30c-4-6-12-2-8 4l8 8 8-8c4-6-4-10-8-4z" fill="#E07A2E"/>')},
members:{1:svg(pp(60,1.5,...OR)),2:svg(pp(44,1.25,...OR)+pp(78,1.25,...SL)),3:svg(pp(34,1.1,...OR)+pp(64,1.1,...SL)+pp(92,.7,...LO)),5:svg(pp(24,.9,...OR)+pp(50,1.05,...SL)+pp(76,.7,...LO)+pp(100,.95,...GB))},
outing:{low:svg(CASE+OK),high:svg(CASE+QM(94,88,'#8E9EA3'))}};
/* 評估每題的場景 */
const QZS=['home','dine','park','play','clinic','home'];
/* 評估每題的姿態 */
const QZP=['stand','sit','stand','play','sit','sit'];
/* v131 評估的狗狗全部用「插圖小物件」裡的圖；原圖朝左的在評估畫面翻成朝右（面向題目卡），不影響「一生」 */
const QMIR=['gdR','gdS','gdT','mtW','mxT','mxS','mxH','pdR','pdS','pdB','shRun','cgRun','pmRun','gdRun','mtRun','mxRun','pdRun'];
/* v131 每天小知識視窗裡的狗狗：做得很好／還可以／需要調整，都用插圖資料夾的圖 */
const KDOG={shiba:['shE','s2S','shS'],corgi:['cgH','cgS','cgD'],pom:['pmP','pmS','pmA'],golden:['gdT','gdS','gdR'],maltese:['mtW','mtW','mtA'],mutt:['mxH','mxS','mxT'],poodle:['pdS','pdR','pdB'],husky:['husky_walk','husky_stand','husky_sit']};
function qdog(i){const k=B[S.b].k,h=NPH[k],p=QZP[i]=='play'?(h&&h.run?'run':'walk'):QZP[i];
const v=SVP[k];if(v&&v.quiz){const s=v.quiz[i];return `<div class="qz-dog sv${SVB.includes(s)?' bust':''}${SVF.includes(s)||QMIR.includes(s)?' mir':''} ${s}" id="qzd"><img src="${A[s]}" alt="${S.b}">`}
return h?`<div class="qz-dog np ${p}" id="qzd"><img src="${A[k+'_'+p]}" style="height:${Math.min(112,104*h[p]/h.stand).toFixed(1)}%" alt="${S.b}">`:`<div class="qz-dog" id="qzd"><img src="${A[k]}" alt="${S.b}">`}
/* 小飼主登記表：進入評估第 1 題前填寫一次（回首頁後重新填） */
/* 登記表的預設選項：欄位先帶入預設值，可以點選項快速換，也可以直接改成自己的 */
const RGD={n:['小飼主','小毛','小寶','小樂'],a:[9,10,11,12]};
const RGW=['散步、逛公園','在家陪伴、一起放鬆','一起出遊、旅行','教牠新把戲','拍照、留下紀錄'];
/* 小飼主證：上方是會跟著填寫即時更新的證件卡；下面一步一步填（名字、年齡、想一起做的事、想養的狗）。
   承諾不用打勾，改成「按一下蓋上爪印」。欄位 id 不變（rgn、rga、rgw、rgp、rgok），測試用 SKIP 也照常能用。 */
const RGE={'散步、逛公園':'🌳','在家陪伴、一起放鬆':'🛋️','一起出遊、旅行':'🚗','教牠新把戲':'🎾','拍照、留下紀錄':'📸'};
/* v100 小飼主證的圖示改成幾何向量插圖（不用 emoji），配色跟網站一致 */
const RGS=(b,v='0 0 40 40')=>`<svg viewBox="${v}" aria-hidden="true" focusable="false">${b}</svg>`;
/* v111 小飼主證的圖示改成跟網站插圖一樣的低多邊形（幾何切面）風格：全部用直線多邊形，每個面 2～3 個深淺色 */
const RGF=a=>a.map(([c,p])=>`<polygon fill="${c}" points="${p}"/>`).join('');
const RGI={'散步、逛公園':RGS(RGF([['#E5CFAF','4,34 36,34 34,37 6,37'],['#A86B3C','18,21 22,21 23,34 17,34'],['#8C5530','20,21 22,21 23,34 20,34'],
['#8DBF7A','20,15 20,3 29,6'],['#6FA866','20,15 29,6 34,14'],['#5E9457','20,15 34,14 31,23'],['#6FA866','20,15 31,23 23,26'],['#5E9457','20,15 23,26 13,25'],['#6FA866','20,15 13,25 7,20'],['#8DBF7A','20,15 7,20 7,11'],['#A9CF8E','20,15 7,11 12,5'],['#A9CF8E','20,15 12,5 20,3'],['#C3E0A9','12,5 20,3 16,9']])),
'在家陪伴、一起放鬆':RGS(RGF([['#8BBAD0','8,9 32,9 33,21 7,21'],['#7FB0C8','20,9 32,9 33,21 21,21'],['#F2C46D','12,12 19,11 20,18 13,19'],['#E3AE52','16,11.5 19,11 20,18 16.5,18.5'],
['#5B93AE','5,20 35,20 36,28 4,28'],['#4E8199','20,20 35,20 36,28 20,28'],['#7FB0C8','2,16 9,15 10,29 3,29'],['#6C9EB7','6,15.5 9,15 10,29 6.5,29'],['#7FB0C8','31,15 38,16 37,29 30,29'],['#6C9EB7','34.5,15.5 38,16 37,29 33.5,29'],
['#1E3440','6,29 9,29 8.5,33 6.5,33'],['#1E3440','31,29 34,29 33.5,33 31.5,33']])),
'一起出遊、旅行':RGS(RGF([['#F09A55','11,18 15,9 26,9 31,18'],['#CFE6F0','14,17 16.5,11 19.5,11 19.5,17'],['#B5D6E6','21,17 21,11 24.5,11 27.5,17'],
['#F09A55','3,20 11,17 31,17 37,20 37,28 3,28'],['#E58A44','20,17 31,17 37,20 37,28 20,28'],['#D9772B','3,24 37,24 37,26 3,26'],['#F2C46D','34,21 37,21.5 37,23 34,23'],
['#1E3440','16,29 14,32.5 10,32.5 8,29 10,25.5 14,25.5'],['#2C4655','8,29 10,25.5 14,25.5 16,29'],['#FBE3C8','12,27.5 13.5,29 12,30.5 10.5,29'],
['#1E3440','32,29 30,32.5 26,32.5 24,29 26,25.5 30,25.5'],['#2C4655','24,29 26,25.5 30,25.5 32,29'],['#FBE3C8','28,27.5 29.5,29 28,30.5 26.5,29']])),
'教牠新把戲':RGS(RGF([['#C9DB5A','19,22 31,22 27.5,30.5'],['#B6C94A','19,22 27.5,30.5 19,34'],['#C9DB5A','19,22 19,34 10.5,30.5'],['#B6C94A','19,22 10.5,30.5 7,22'],['#D8E77A','19,22 7,22 10.5,13.5'],['#E2EE8E','19,22 10.5,13.5 19,10'],['#D8E77A','19,22 19,10 27.5,13.5'],['#C9DB5A','19,22 27.5,13.5 31,22'],
['#FFF9EF','11,14 15,18 16,22 15,26 11,30 12.5,31 16.8,26.5 18,22 16.8,17.5 12.5,13'],['#FFF9EF','27,14 23,18 22,22 23,26 27,30 25.5,31 21.2,26.5 20,22 21.2,17.5 25.5,13'],
['#F09A55','33,1.5 34.6,5.4 38.5,7 34.6,8.6 33,12.5 31.4,8.6 27.5,7 31.4,5.4'],['#F2B06F','33,1.5 34.6,5.4 38.5,7 33,7'],['#F2C46D','35.5,13.5 37,15 35.5,16.5 34,15']])),
'拍照、留下紀錄':RGS(RGF([['#2C4655','13,13 16,8 24,8 27,13'],['#1E3440','4,13 36,13 36,33 4,33'],['#2C4655','4,13 20,13 4,26'],['#F09A55','4,17 36,17 36,21 4,21'],['#E58A44','20,17 36,17 36,21 20,21'],['#F2C46D','29,14 33,14 33,16 29,16'],
['#FBE3C8','28,23 25.7,28.7 20,31 14.3,28.7 12,23 14.3,17.3 20,15 25.7,17.3'],['#7FB0C8','25.5,23 23.9,26.9 20,28.5 16.1,26.9 14.5,23 16.1,19.1 20,17.5 23.9,19.1'],['#5B93AE','20,23 25.5,23 23.9,26.9 20,28.5 16.1,26.9 14.5,23'],['#fff','16.5,20 19.5,18.8 18,22']]))};
const RGPAW=RGS(`<g fill="currentColor">${RGF([['currentColor','20,19 26,21 30,27 28,33 20,32 12,33 10,27 14,21'],['currentColor','6,14 10,13 12,17 11,22 7,23 5,19'],['currentColor','13,6 17,5 19,9 18.5,15 14.5,16 12.5,11'],['currentColor','27,6 23,5 21,9 21.5,15 25.5,16 27.5,11'],['currentColor','34,14 30,13 28,17 29,22 33,23 35,19']])}</g><g fill="#fff" opacity=".22">${RGF([['#fff','14,21 20,19 20,26 10,27'],['#fff','6,14 10,13 8,18 5,19'],['#fff','13,6 17,5 15.5,10 12.5,11'],['#fff','23,5 27,6 27.5,11 25,10'],['#fff','30,13 34,14 35,19 31.5,17']])}</g><polygon fill="#000" opacity=".12" points="20,26 30,27 28,33 20,32"/>`),
RGEYE=RGS(RGF([['#1E3440','10,0.5 17.5,5 19,13 16.2,21.3 10,24 3.8,21.3 1,13 2.5,5'],['#fff','10,2 16,6 17.5,13 15,20 10,22.5 5,20 2.5,13 4,6'],['#E9E2D6','10,12 17.5,13 15,20 10,22.5'],['#1E3440','12,10 15,12.5 14,16.5 10.5,17 9.5,13'],['#fff','12.2,11.3 13.8,12.4 12.4,13.6'],
['#1E3440','28,0.5 35.5,5 37,13 34.2,21.3 28,24 21.8,21.3 19,13 20.5,5'],['#fff','28,2 34,6 35.5,13 33,20 28,22.5 23,20 20.5,13 22,6'],['#E9E2D6','28,12 35.5,13 33,20 28,22.5'],['#1E3440','30,10 33,12.5 32,16.5 28.5,17 27.5,13'],['#fff','30.2,11.3 31.8,12.4 30.4,13.6']]),'0 0 38 24'),
RGQ=RGS(RGF([['#F6EADA','20,2 35.6,11 35.6,29 20,38 4.4,29 4.4,11'],['#EEDCC4','20,2 35.6,11 35.6,29 20,38'],['#D9772B','13,13 16,8 24,8 27,13 27,17 22,21 22,24 18,24 18,19.5 23,15.5 22.5,12.5 17.5,12.5 16.5,14.5'],['#C0641F','24,8 27,13 27,17 22,21 22,24 20,24 20,19 23,15.5 22.5,12.5'],['#D9772B','20,27 22.3,29.3 20,31.6 17.7,29.3']])),
RGPOP=RGS(RGF([['#F09A55','6,34 14,16 24,26'],['#F2B06F','6,34 14,16 15.5,19'],['#C2473B','9.8,25.4 11.8,21 18.8,24.6 15.8,27.8'],['#F2C46D','7.6,30.2 8.8,27.6 13,29.6 11,31.6'],
['#7FB0C8','22,6 25,5 26,8 23,9'],['#F2C46D','30,12 33,10 34,13'],['#C2473B','27,20 31,19 31.5,21.5 27.5,22.5'],['#8DBF7A','18,9 20,10 19,13 17,12'],['#8DBF7A','33,25 35,24 36,27 34,28'],['#F09A55','33,3 34,5 32,6']]));const RGL={'散步、逛公園':'散步逛公園','在家陪伴、一起放鬆':'在家放鬆','一起出遊、旅行':'出去旅行','教牠新把戲':'教新把戲','拍照、留下紀錄':'拍照紀錄'};
function regModal(){if($('.rgm'))return;const o=S.owner||{},m=document.createElement('div');m.className='rgm kid';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','rgt');
const w0=o.w||RGW[0],p0=o.p||'';
/* 版型（v91「我的第一張小飼主證」）：左 55% 依序填四件事；右 45% 是即時更新的證件（主要視覺）＋約定爪印＋領取按鈕。手機改成直向：標題 → 證件 → 名字、年齡 → 心願 → 犬種 → 約定 → 領取 */
m.innerHTML=`<form class="rgb kid rgv" novalidate><div class="rgL">
<header class="rg-hd"><small>OWNER CARD</small><h2 id="rgt">我的第一張小飼主證</h2><p>填好 4 件事，蓋上爪印，就能領取專屬證件！</p></header>
<section class="kq rgq q-n"><h3><i>1</i>你叫什麼名字？</h3><input id="rgn" maxlength="10" placeholder="寫下你的名字" autocomplete="off" value="${o.n||RGD.n[0]}"><span class="chp rgc" data-for="rgn"><small>快速選：</small>${RGD.n.map(v=>`<button type="button" data-v="${v}">${v}</button>`).join('')}</span><em></em></section>
<section class="kq rgq q-a"><h3><i>2</i>你今年幾歲？</h3><span class="chp rgc rga4" data-for="rga">${RGD.a.map(v=>`<button type="button" data-v="${v}">${v} 歲</button>`).join('')}</span><div class="kstep"><small>其他年齡</small><button type="button" data-ag="-1" aria-label="少一歲">−</button><input id="rga" type="number" inputmode="numeric" min="1" max="120" value="${o.a||RGD.a[1]}" aria-label="年齡"><span>歲</span><button type="button" data-ag="1" aria-label="多一歲">＋</button></div><em></em></section>
<section class="kq rgq q-w"><h3><i>3</i>你最想和狗狗一起做什麼？</h3><div class="ktiles">${RGW.map(x=>`<button type="button" class="ktile${x==w0?' on':''}" data-w="${x}"><i class="rgic">${RGI[x]}</i><span>${RGL[x]||x}</span></button>`).join('')}</div><input type="hidden" id="rgw" value="${w0}"></section>
<section class="kq rgq q-p"><h3><i>4</i>心裡想養哪種狗狗？</h3><p class="rgnote">現在還不確定也沒關係，等等還可以認識不同的狗狗。</p><div class="kdogs"><button type="button" class="kdog kq-un${p0?'':' on'}" data-p=""><i class="kq0">${RGQ}</i><span>還不確定</span></button>${Object.keys(B).map(k=>`<button type="button" class="kdog${p0==k?' on':''}" data-p="${k}"><img src="${A['ic_'+B[k].k]}" alt=""><span>${k}</span></button>`).join('')}</div><input type="hidden" id="rgp" value="${p0}"></section>
<button type="button" class="rgh">← 回首頁</button></div>
<aside class="rgR">
<p class="rgtip"><i class="rgeye">${RGEYE}</i>證件預覽・會跟著你填的內容改變</p>
<div class="ocard" aria-hidden="true"><i class="oc-geo g1"></i><i class="oc-geo g2"></i>
<div class="oc-hd"><img src="${A.logo}" alt=""><span><small>OWNER CARD</small><b>小飼主證</b></span></div>
<div class="oc-bd"><div class="oc-ph"><i class="kc-av">${OWI}</i></div>
<dl class="oc-dl"><div class="oc-nm"><dt>姓名</dt><dd id="kcN"></dd></div><div><dt>年齡</dt><dd id="kcA"></dd></div><div><dt>心願</dt><dd id="kcW"></dd></div><div><dt>想養</dt><dd class="oc-dog"><i id="kcP"></i><span id="kcPn"></span></dd></div></dl></div>
<div class="oc-ft"><span>毛²評估所・見習小飼主</span><span>NO. 30-DAY</span></div>
<div class="kc-stamp" id="kcS"><span>${RGPAW}</span><small>約定完成</small></div></div>
<section class="kpl"><h3>成為小飼主的約定</h3><p>我願意先學習如何照顧狗狗，遇到不懂的事情會請家人幫忙，也會努力成為負責任的小飼主！</p><input type="checkbox" id="rgok" hidden><button type="button" class="kpaw" aria-pressed="false"><i>${RGPAW}</i><span>按一下，蓋上我的爪印</span></button><em class="rge" id="rge"></em></section></aside></form>`;
const f=$('form',m),err=(id,t)=>{const el=id=='rgok'?$('#rge',m):$('#'+id,m).closest('.kq').querySelector('em');el.textContent=t||'';if(id!='rgok')$('#'+id,m).classList.toggle('bad',!!t)};
/* 證件卡即時更新 */
const card=()=>{const n=$('#rgn',m).value.trim(),a=$('#rga',m).value.trim(),w=$('#rgw',m).value,p=$('#rgp',m).value;$('#kcN',m).textContent=n||'你的名字';$('#kcA',m).textContent=a?a+' 歲':'？ 歲';$('#kcW',m).innerHTML=`<i class="oc-wi">${RGI[w]||''}</i>${RGL[w]||w}`;$('#kcP',m).innerHTML=p?`<img src="${A['ic_'+B[p].k]}" alt="">`:`<b>${RGQ}</b>`;$('#kcPn',m).textContent=p||'還不確定'};
const pledge=on=>{$('#rgok',m).checked=on;const b=$('.kpaw',m);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);$('span',b).textContent=on?'約定完成！':'按一下，蓋上我的爪印';$('#kcS',m).classList.toggle('on',on);if(on){err('rgok','');const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2)}};
/* v145 拿掉「領取我的小飼主證」按鈕：蓋上爪印後停一下，直接進入完成畫面。先顯示完成畫面（完整證件＋恭喜），按「開始」才照原本流程：第一次打開遊玩說明、進入評估 setup() */
const go=first=>{if(m._d){m._d.remove();m._d=null}if(S.step<4){S.b=best();setup()}m.classList.add('out');setTimeout(()=>m.remove(),RM?0:300)};
const done=first=>{m._done=first?2:1;const d=document.createElement('div');d.className='rgdone';d.setAttribute('role','status');
d.innerHTML=`<div class="rgd-in">${$('.ocard',m).outerHTML}<h3><i class="rgpop">${RGPOP}</i>恭喜！你正式成為<span class="nb">毛²評估所的</span><span class="nb">小飼主見習生！</span></h3><p>下一關：回答 5 個小問題，找出和你最合拍的狗狗！</p><button type="button" class="rgd-go">出發！開始評估 →</button></div>`;
document.body.append(d);m._d=d;const g=$('.rgd-go',d);g.addEventListener('click',()=>go(first));setTimeout(()=>g.focus({preventScroll:true}),60);
const r=$('.ocard',d).getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2);setTimeout(()=>burst(r.left+r.width*.2,r.top+r.height*.3),250);setTimeout(()=>burst(r.left+r.width*.8,r.top+r.height*.3),450)};
/* 名字、年齡都填好才算數；沒填好就跳到那一格提醒 */
const valid=()=>{const n=$('#rgn',m).value.trim(),a=$('#rga',m).value.trim(),ag=+a,okA=ag>=1&&ag<=120&&Number.isInteger(ag);
err('rgn',n?'':'寫下你的名字吧！');err('rga',!a?'告訴我們你幾歲吧！':okA?'':'年齡要是 1 到 120 的數字喔');
const bad=!n?'rgn':!a||!okA?'rga':'';if(bad){const el=$('#'+bad,m);el.focus();el.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'})}return !bad};
const stamp=()=>{if(m._p||m._done||!valid())return;m._p=1;pledge(true);setTimeout(()=>{if(m.isConnected)f.requestSubmit()},RM?300:1000)};
f.addEventListener('submit',ev=>{ev.preventDefault();if(m._done){go(m._done==2);return}if(!valid()){m._p=0;pledge(false);return}
if(!$('#rgok',m).checked){const el=$('.kpaw',m);err('rgok','記得先蓋上爪印，完成約定喔！');el.focus();el.classList.remove('shk');void el.offsetWidth;el.classList.add('shk');return}
const n=$('#rgn',m).value.trim(),ag=+$('#rga',m).value.trim();
const first=!S.reg;S.owner={n,a:ag,w:$('#rgw',m).value,p:$('#rgp',m).value,ok:1};S.ex=RGT[S.owner.w]?[RGT[S.owner.w]]:[];S.reg=1;rsave('pf');card();done(first)});
/* 預設選項：點一下就填入；目前的值會亮起；點進欄位時，若還是預設值就整段選取，直接打字就能取代 */
const rgOn=()=>{$$('.rgc',m).forEach(c=>{const v=$('#'+c.dataset.for,m).value.trim();$$('button',c).forEach(b=>b.classList.toggle('on',b.dataset.v==v))});card()};rgOn();
$$('.rgc',m).forEach(c=>c.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();const i=$('#'+c.dataset.for,m);i.value=b.dataset.v;err(i.id,'');rgOn();if(i.id=='rgn'){i.focus();i.select()}}));
['rgn','rga'].forEach(id=>{const i=$('#'+id,m);i.addEventListener('input',()=>{err(id,'');rgOn()});i.addEventListener('focus',()=>{if($$('.rgc button',m).some(b=>b.dataset.v==i.value.trim()))setTimeout(()=>i.select(),0)})});
f.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||t.closest('.rgdone'))return;
if(t.dataset.ag){const i=$('#rga',m),v=Math.min(120,Math.max(1,(+i.value||RGD.a[1])+(+t.dataset.ag)));i.value=v;err('rga','');rgOn()}
else if(t.dataset.w!=null){$('#rgw',m).value=t.dataset.w;$$('.ktile',m).forEach(x=>x.classList.toggle('on',x==t));card()}
else if(t.dataset.p!=null){$('#rgp',m).value=t.dataset.p;$$('.kdog',m).forEach(x=>x.classList.toggle('on',x==t));card()}
else if(t.classList.contains('kpaw'))stamp()});
$('.rgh',m).addEventListener('click',()=>{m.remove();cover()});
document.body.append(m);setTimeout(()=>{const i=$('#rgn',m);if(i&&!i.value)i.focus()},350)}
/* 小飼主名牌：登記後整個流程固定在畫面右下角。不能點（點擊會穿過去）；底下有按鈕或文字時自動變淡，不擋內容 */
const OWB=document.createElement('div');OWB.id='owb';OWB.hidden=true;OWB.setAttribute('aria-hidden','true');document.body.append(OWB);
const OWI='<svg viewBox="0 0 40 40"><polygon fill="#F2C46D" points="20,0 34.1,5.9 40,20 34.1,34.1 20,40 5.9,34.1 0,20 5.9,5.9"/><polygon fill="#E9B653" points="20,0 34.1,5.9 40,20 34.1,34.1 20,40"/><polygon fill="#F1D2AE" points="9,21 10.5,19 11,27 8.5,26"/><polygon fill="#F1D2AE" points="31,21 29.5,19 29,27 31.5,26"/><polygon fill="#FBE3C8" points="20,12 29.5,17 30,27 20,34 10,27 10.5,17"/><polygon fill="#F1D2AE" points="20,23 30,27 20,34"/><polygon fill="#1E3440" points="8.5,21 10,11 16,6.5 24,6.5 30,11 31.5,21 27,16 20,14.5 13,16"/><polygon fill="#2C4655" points="20,6.5 24,6.5 30,11 31.5,21 27,16 20,14.5"/><polygon fill="#1E3440" points="16,22.6 17.3,24 16,25.4 14.7,24"/><polygon fill="#1E3440" points="24,22.6 25.3,24 24,25.4 22.7,24"/><polygon fill="#F2A08C" points="12.5,27 14,26.3 14.5,27.8 13,28.3"/><polygon fill="#F2A08C" points="27.5,27 26,26.3 25.5,27.8 27,28.3"/><polygon fill="#1E3440" points="16.8,28 20,30 23.2,28 23.2,29 20,31.2 16.8,29"/></svg>',
OWHIT='button,a,input,select,textarea,label,[data-a],[data-m],[data-f],[role=button],.opt,.cd,.kc,.pl,h1,h2,h3,p,b,small,span,em,strong,li,img';
function owbUpd(){const o=S.owner;if(!o||$('.rgm')||$('#cv')||$('.intro')){OWB.hidden=true;return}
const pet=S.name&&$('.lf,.mm,.fw')?S.name:S.b+'（還沒取名）',h=`${OWI}<div><b>嗨！${o.n}</b><small>守護對象：${pet}</small></div>`;
if(OWB._h!==h){OWB.innerHTML=h;OWB._h=h}OWB.hidden=false;
const r=OWB.getBoundingClientRect();let hit=false;const pts=[];for(let ix=0;ix<5;ix++)for(let iy=0;iy<3;iy++)pts.push([r.left+6+(r.width-12)*ix/4,r.top+6+(r.height-12)*iy/2]);for(const [x,y] of pts){const el=document.elementFromPoint(x,y);if(el&&el!==document.body&&el.closest(OWHIT)&&!el.closest('#tskip')){hit=true;break}}
OWB.classList.toggle('dim',hit)}
setInterval(owbUpd,300);addEventListener('resize',owbUpd);addEventListener('scroll',owbUpd,true);
/* 評估題卡上的登記資訊：心願、想養的狗與牠目前的契合度 */
const qme=()=>{const o=S.owner;if(!o)return'';const p=o.p&&B[o.p]?`<span>想養：<b>${o.p}</b>${S.step>0?`・目前 ${fit(o.p).pct}%`:''}</span>`:'';return `<p class="qz-me"><span>心願：<b>${o.w}</b></span>${p}</p>`};
function setup(){if(S.step<4)S.b=best();if(S.step==0&&!S.reg)setTimeout(regModal,0);else if(S.reg)rsave('pf');const s=ST[S.step],i=S.step,N=ST.length-1,two=s.o&&s.o.length==2;
const cards=s.o?`<div class="cards ${two?'two':''}">${s.o.map((x,j)=>`<button class="cd ${S.pf[s.k]===x[0]?'on':''}" data-a="val" data-v="${x[0]}" aria-pressed="${S.pf[s.k]===x[0]}">${S.pf[s.k]===x[0]?'<span class="op on">✓ 你選了這個</span>':''}${IC[s.k][x[0]]}<b>${x[1]}</b><small>${x[2]}</small></button>`).join('')}</div>`:`<div class="nmw"><input class="nm" id="nm" maxlength="8" placeholder="${dfn()}" value="${S.name}" autocomplete="off"><button class="go" data-a="go">下一步 →</button></div>`;
app.innerHTML=nav(i==5?1:0)+`<main class="qz"><div class="qz-bg" style="background-image:url(${A[QZS[i]]})"></div>${qdog(i)}${i>0?`<span class="qz-mp">${i<5?`目前最合拍<b>${S.b} ${fit(S.b).pct}%</b>`:S.b}</span>`:''}</div><section class="qz-card"><div class="qz-top"><span class="qz-eb">${EB[i]}</span><div class="qz-paws">${ST.slice(0,N).map((_,j)=>`<i class="${j<i?'done':j==i?'now':''}"></i>`).join('')}</div></div><div class="qz-num"><span class="qz-of">第</span><b>${i+1}</b><span>題，共 ${N} 題</span></div><h1>${s.t}</h1><p>${SUBT[i]}</p>${qme()}${cards}<div class="qz-foot"><button class="bk2" data-a="back">← 上一步</button></div></section></main>`;
root.style.setProperty('--ac',B[S.b].ac);scrollTo(0,0)}
function showDog(){root.style.setProperty('--ac',B[S.b].ac);$('.stage').innerHTML=dogH();$('#trt').innerHTML=trt();const r=$('.stage').getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2)}
const HOME=`<svg viewBox="0 0 860 604" preserveAspectRatio="xMidYMid slice"><rect width="860" height="604" fill="#F0CFAA"/><polygon points="0,0 520,0 300,430 0,430" fill="#F6DDBE"/><polygon points="520,0 860,0 860,430 300,430" fill="#EDC096"/><polygon points="610,0 860,0 860,230 700,430 560,430" fill="#E9B58A" opacity=".55"/><rect x="520" y="70" width="250" height="270" fill="#E6D3B4"/><polygon points="534,84 756,84 756,326 534,326" fill="#CFE0DC"/><polygon points="534,250 600,200 680,262 756,215 756,326 534,326" fill="#A9B77C"/><polygon points="600,326 680,262 756,326" fill="#7F9A66"/><circle cx="700" cy="170" r="22" fill="#F6C46E"/><rect x="640" y="84" width="10" height="242" fill="#E6D3B4"/><polygon points="0,430 860,430 860,604 0,604" fill="#DDB48C"/><polygon points="0,500 860,470 860,604 0,604" fill="#E7C6A0"/><polygon points="0,330 60,300 210,330 270,440 0,450" fill="#E48D72"/><polygon points="40,360 170,350 260,450 0,456" fill="#F1BE9E"/><polygon points="60,350 130,300 190,360" fill="#F3B15E"/><polygon points="150,340 230,310 250,376" fill="#9BAA7C"/><polygon points="0,440 290,440 300,462 0,470" fill="#9BA36A"/><polygon points="740,540 800,420 830,430 790,540" fill="#D4806A"/><polygon points="770,430 700,360 740,330 790,420" fill="#8FA66A"/><polygon points="790,425 830,330 860,350 840,430" fill="#6C8A55"/><polygon points="780,430 760,320 800,350" fill="#A5B87C"/></svg>`;
const NAVS=['評估','配對','一生','回憶錄','我的照顧準備報告','成為飼主的必修課'],SH=['幼犬期','青年期','成熟成犬期','高齡期'],FS=[1,9,16,23],AGE=[0,0,0,0,0,0,1,1,1,2,2,2,2,3,3,4,4,5,6,6,7,8,9,10,11,12,13,14,15,15],MD=['早晨','午後','黃昏','夜晚'];
const nav=a=>`<header class="top"><button class="top-logo" data-a="home" aria-label="回首頁"><img src="${A.logo}" alt="毛²評估所"></button><nav class="dock" aria-label="體驗步驟"><span class="dk ${a<0?'on':''}" data-a="home" role="button" tabindex="0" aria-label="首頁"><i class="paw"></i><span>首頁</span></span>${NAVS.map((n,i)=>`<span class="dk st ${i==a?'on':i<a?'done':i>1?'locked':''}" ${i<2?`data-a="nav" data-i="${i}" role="button" tabindex="0"`:''} aria-label="${n}"><b>0${i+1}</b><span>${n}</span></span>`).join('')}</nav></header>`;
/* 評估 → 配對 */
const SZ=b=>b.z<1?1:b.z>1?3:2,cl1=v=>Math.max(0,Math.min(1,v));
const LS={'柴犬':'12–15','柯基犬':'12–14','博美犬':'12–16','貴賓犬':'12–15','馬爾濟斯':'12–15','黃金獵犬':'10–12','哈士奇':'12–14','米克斯':'10–15'};
const XPT={親人:{shiba:2,corgi:4,pom:4,poodle:4,maltese:5,golden:5,husky:3,mutt:3},乖巧:{shiba:3,corgi:3,pom:3,poodle:4,maltese:4,golden:4,husky:1,mutt:3},安靜:{shiba:4,corgi:3,pom:1,poodle:3,maltese:3,golden:4,husky:2,mutt:3},聰明好教:{shiba:3,corgi:4,pom:3,poodle:5,maltese:3,golden:5,husky:2,mutt:3}};
const xs=(b,t)=>t=='活潑'?b.e:t=='不太掉毛'?6-b.s:XPT[t][b.k];
const PER={'米克斯':[.5,1,1,.5],'馬爾濟斯':[.5,2.5,0,0],'貴賓犬':[1,2.5,2,1],'博美犬':[.5,2,2,0],'柯基犬':[1.5,2,1.5,1],'柴犬':[2,2,1,.5],'哈士奇':[2.5,2.5,2,1],'黃金獵犬':[2,2.5,2,0]},HM=['small','elevator','house','yard'],MB=[1,2,3,5],OT=['low','high'];
function fit(bn,pf=S.pf){const b=B[bn],need=SZ(b)+(b.e>=5?.5:0),sup={small:1.2,elevator:2,house:3,yard:3.8}[pf.home]||2,sp=cl1(1-Math.max(0,need-sup)*.28),
al={1:1,2:1.7,3:2.4,4:3}[pf.athome]||1.7,out=pf.outing=='high',exn=1+(b.e-1)/2,exs=1+(al-1)*.45+(out?.9:0),ex=cl1(1-Math.max(0,exn-exs)*.45),
co=cl1(1-Math.max(0,(6-b.a)-(al*1.5+(out?0:.8)))*.28),s2={1:.35,2:.6,3:.9,5:1}[pf.members]||.6,cr=cl1(1-Math.max(0,(b.g+b.s+b.e)/15-s2)*.9),
bud={1:2.2,2:3.2,3:4.2,4:5.2}[pf.budget]||3.2,bu=cl1(1-Math.max(0,SZ(b)+b.g*.5-bud)*.35),pe=PER[bn],v=[HM.indexOf(pf.home),pf.athome-1,MB.indexOf(pf.members),OT.indexOf(pf.outing)],rg=[3,3,3,1];let d=0,n=0;v.forEach((x,i)=>{if(isNaN(x)||x<0)return;d+=Math.abs(x-pe[i])/rg[i];n++});
const per=n?1-d/n:.6,ow=S.owner||{},tr=RGT[ow.w],wf=tr?xs(b,tr)/5:.6,lk=ow.p==bn?3:0,/* v146 顯示用上限：沒有大人一起分擔、費用還沒跟大人談好，就不會寫「已具備」（合拍度 pct 照舊） */cap=(v,m)=>Math.min(v,m||1);return {sp,ex,co:cap(co,{1:.7}[pf.athome]),cr:cap(cr,{1:.5,2:.8}[pf.members]),bu:cap(bu,{1:.5,2:.7}[pf.budget]),wf,tr,lk,pct:Math.min(99,Math.round(32+67*(.4*(.2*sp+.2*ex+.2*co+.15*cr+.25*bu)+.45*per+.15*wf))+lk)}}
/* 登記表的「最想和毛孩一起做的事」→ 狗的特質（也會讓「一生」出現對應的期待落差旁白） */
const RGT={'散步、逛公園':'活潑','在家陪伴、一起放鬆':'安靜','一起出遊、旅行':'親人','教牠新把戲':'聰明好教','拍照、留下紀錄':'乖巧'},
RGM={活潑:['牠愛散步，和你一起逛公園剛好','牠不太愛跑跳，散步要慢慢來'],安靜:['個性沉穩，適合在家一起放鬆','精力旺盛，在家很難安靜放鬆'],親人:['親人好相處，帶出門很自在','比較怕生，出遊前要多練習'],聰明好教:['聰明好教，學新把戲很快','有自己的主見，教把戲要多點耐心'],乖巧:['個性乖巧，拍照比較配合','靜不下來，拍照要多點耐心']};
const rank=()=>Object.keys(B).sort((a,b)=>fit(b).pct-fit(a).pct),best=()=>rank()[0];
function ready(pf=S.pf){const v=[['空間',{small:3,elevator:5,house:8,yard:10}[pf.home]||5],['家庭',{1:3,2:5,3:8,5:9}[pf.members]||5],['時間',{1:2,2:4,3:7,4:9}[pf.athome]||5],['出遠門',{low:8,high:4}[pf.outing]||5],['預算',{1:3,2:5,3:8,4:10}[pf.budget]||5]];return {v,pct:Math.round(v.reduce((a,x)=>a+x[1],0)/(v.length*10)*100)}}
const mp=()=>`<span class="mp">目前最合拍<b>${S.b} ${fit(S.b).pct}%</b></span>`;
/* 配對：主卡公園邀玩／客廳站立；小卡站立；背面與取名坐下 */
/* v98 配對階段的狗狗都用側面插圖（assets/dogs/*-side.svg） */
const mdog=(b,p,cls,w)=>`src="${A[b.k]}" class="${cls} sdg sdg-${w}"`;
function mtop(){const k=S.b,b=B[k],f=fit(k),r=ready(),no=Object.keys(B).indexOf(k)+1,park=b.e>=4,C=2*Math.PI*42,
chips=[['小型','中型','大型'][SZ(b)-1],'運動 '+['低','低','中','高','高'][b.e-1],'陪伴 '+(b.a<=2?'高':b.a==3?'中':'低'),'掉毛 '+(b.s<=2?'低':b.s==3?'中':'高'),'壽命約 '+LS[k]+' 歲'],
chk=[[f.sp,f.sp>=.85?'家裡空間剛剛好':f.sp>=.6?'家裡有點小，要常帶牠出門':'家裡空間可能不太夠，要和家人想想辦法'],[f.ex,f.ex>=.85?'陪牠運動的時間夠':f.ex>=.6?'要多安排散步時間':'牠需要的運動可能不夠，要先排好誰帶牠出門'],[f.co,f.co>=.85?'陪牠的時間夠':f.co>=.6?'陪牠的時間有點少':'牠一個人在家的時間可能太長，要和家人討論誰來陪'],[f.cr,f.cr>=.85?'家人可以一起照顧':f.cr>=.6?'照顧工作要請家人一起分擔':'照顧工作可能太多，需要全家一起分擔'],[f.bu,f.bu>=.85?'花費應該準備得來':f.bu>=.6?'花費要和家人再算一算':'每個月的花費，要先和家人好好討論']];if(f.tr)chk.push([f.wf>=.8?1:.7,RGM[f.tr][f.wf>=.8?0:1]]);const ow=S.owner||{},wp=ow.p&&B[ow.p]?ow.p:'',want=!wp?'':wp==k?`<p class="mwant ok">這就是你登記時想養的狗狗！（加 3% 合拍度）</p>`:`<p class="mwant">你登記時想養的是 <b>${wp}</b>，合拍度 ${fit(wp).pct}%。<button data-a="mdog" data-v="${wp}">看看牠 →</button></p>`;
root.style.setProperty('--ac',b.ac);
$('#mtop').innerHTML=`<div class="mhd"><div><button class="mbk" data-a="mback">← 重新評估</button><small>${k==S.best?'⭐ 最合拍':'🐾 你挑的狗狗'}</small><h1>${k==S.best?'和你最合拍的狗狗':'也可以考慮牠'}</h1></div>
<div class="rdy"><div class="rg2"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#F6EADA" stroke-width="10"/><circle cx="50" cy="50" r="42" fill="none" stroke="#F09A55" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C*r.pct/100} ${C}" transform="rotate(-90 50 50)"/></svg><b>${r.pct}<small>%</small></b></div><div><em>你家的準備度</em><p>${r.pct>=75?'很多條件都具備了！還是要和家人再確認一次。':r.pct>=50?'準備了一部分，有些地方要和家人一起調整。':'還有不少地方，可以先和家人討論、慢慢準備。'}</p><div class="rb">${r.v.map(([n,x])=>`<div>${n}<i><s style="width:${x*10}%"></s></i><span>${x>=8?'已具備':x>=5?'再準備':'要討論'}</span></div>`).join('')}</div></div></div></div>
<div class="mcard"><div class="msc"><div class="sl on" style="background-image:url(${park?A.park:A.home})"></div><div class="bdg"><b>${f.pct}</b>% 合拍</div><div class="stgm">${park?'公園':'客廳'}・午後</div><img ${mdog(b,park?'play':'stand','mdg','main')} alt="${k}"></div>
<div class="mif"><small>NO.0${no} · ${b.en}</small><h2>${k}</h2><div class="chips">${chips.map(c=>`<span>${c}</span>`).join('')}</div><div class="chk">${chk.map(([v,t])=>`<div><i class="${v>=.85?'':'w'}">${v>=.85?'✓':'!'}</i><em>${v>=.85?'已具備':v>=.6?'再準備':'和家人討論'}</em><span>${t}</span></div>`).join('')}</div><p class="mwant">這只是依照 5 題回答的參考，不是決定能不能養狗。真的要養狗，要全家一起討論、一起決定喔！</p>${want}<button class="tr2" data-a="mgo">選牠，開始體驗 →</button></div></div>`}
const ICO=['米克斯','馬爾濟斯','貴賓犬','博美犬','柯基犬','柴犬','哈士奇','黃金獵犬'];
const PW=n=>`<div class="kp">${[1,2,3,4,5].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>`,PW3=n=>`<div class="kp">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>`,LV=['低','低','中','高','高'];
const kstT=on=>on?'✓ 目前配對中':'點卡片，認識牠';
function kcard(k){const b=B[k],no=Object.keys(B).indexOf(k)+1,sz=SZ(b),szn=['小型','中型','大型'][sz-1],nd=6-b.a,ex=b.e,sh=b.s,on=k==S.b,
M=(l,w,p)=>`<div><b>${l}</b>${p}<em>${w}</em></div>`;
return `<div class="kc ${on?'on':''}" data-a="kpick" data-v="${k}" role="button" tabindex="0" aria-label="選擇${k}，翻面看照顧重點" style="--c:${b.ac}"><div class="kin">
<div class="kf"><div class="kt"><b>NO.0${no}${k==S.best?'<u>BEST</u>':''}${S.owner&&S.owner.p==k?'<u class="lk">想養</u>':''}</b></div>
<div class="ksc"><i class="kpc">${fit(k).pct}<small>% 合拍</small></i><img ${mdog(b,'stand','','card')} alt="${k}"></div>
<div class="kn"><h3>${k}</h3><small>${b.en}</small></div>
<div class="km">${M('體型',szn,PW3(sz))}${M('運動',LV[ex-1],PW(ex))}${M('陪伴',nd>=4?'高需求':nd==3?'中':'低需求',PW(nd))}${M('掉毛',LV[sh-1],PW(sh))}</div>
<div class="kst">${kstT(on)}</div></div>
<div class="kb" data-a="kflip"><div class="kbh"><img src="${A['ic_'+b.k]}" class="kic" alt=""><div><small>${b.tag} · 壽命約 ${LS[k]} 歲</small><h4>${k}</h4></div></div>
<h5>🐾 照顧小檔案</h5><ul class="kbn"><li><b>🏃 運動</b><span>${b.n.act}</span></li><li><b>🏠 陪伴</b><span>${b.n.alone}</span></li><li><b>🪮 毛髮</b><span>${b.n.care}</span></li><li><b>💰 花費</b><span>${b.n.cost}</span></li></ul>
<div class="kbr"><b>🎓 怎麼教牠</b>${b.n.train}</div>
<button class="kbk" data-a="kflip" aria-label="翻回正面">↻ 翻回正面</button></div></div></div>`}
/* 配對小卡：每張卡第一次點會翻到背面，停 1.5 秒後自動翻回；之後再點就停在背面，要再點一次才翻回 */
const KSTAY=1500,KFLIP=800;
function kflip(c,on){clearTimeout(c._kt);c.classList.toggle('flip',!!on);c.setAttribute('aria-pressed',!!on)}
function kpick(c){if(c.classList.contains('flip'))return kflip(c,0);
const k=c.dataset.v,first=!S.kseen[k];S.kseen[k]=1;S.b=k;rsave('match');
$$('.kc').forEach(x=>{const on=x.dataset.v==k;x.classList.toggle('on',on);$('.kst',x).textContent=kstT(on);if(x!=c)kflip(x,0)});
mtop();const r=c.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2);kflip(c,1);
if(first)c._kt=setTimeout(()=>{if(!c.isConnected)return;kflip(c,0);c._kt=setTimeout(()=>{if(c.isConnected&&!$('.nmd'))scrollTo({top:0,behavior:'smooth'})},RM?0:KFLIP)},(RM?0:KFLIP)+KSTAY)}
function match(keep){window.achCheck&&achCheck();const ord=rank();S.best=ord[0];if(!keep)S.b=ord[0];rsave('match');
app.innerHTML=nav(1)+`<main class="mtc"><section class="mtop" id="mtop"></section><section class="mbot" id="kbot"><p class="ot9">八位毛孩<small>點卡片認識牠，也可以換一隻。</small></p><p class="kgp">🐾 每隻狗狗都有自己的個性，品種只能幫助我們了解可能的需求，真正照顧時還是要觀察牠。</p><div class="kg">${ord.map(kcard).join('')}</div></section></main>`;mtop();scrollTo(0,0)}
/* v143 沒取名時的預設名字：依品種和毛色 */
const DFN={'柴犬':'小麥','柯基犬':'吐司','博美犬':'棉花','貴賓犬':'可可','馬爾濟斯':'小雪','黃金獵犬':'阿金','哈士奇':'灰灰','米克斯':'花花'},dfn=()=>DFN[S.b]||'毛毛',setName=v=>{v=v.trim();S.nmd=!v;S.name=v||dfn()};
function nameModal(){if($('.nmd'))return;if(S.nmd){S.name='';S.nmd=false}const k=S.b,b=B[k],m=document.createElement('div');m.className='nmd';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
m.innerHTML=`<div class="nmb n2"><button class="nx" data-a="nmx" aria-label="關閉">×</button><div class="nmp${SVP[b.k]&&SVB.includes(SVP[b.k].face)?' bust':''}" style="--c:${b.ac};background-image:url(${A.home})"><img ${mdog(b,'sit','','face')} alt="${k}"><span class="ntag" aria-hidden="true"><i>🐾</i><b id="ntg">${S.name||dfn()}</b></span></div><div class="nmf"><small>NAME · IT</small><h2>幫牠取個名字吧！</h2><p>${k}・和你的合拍度 ${fit(k).pct}%</p><div class="nmrow"><input class="nm2" id="nm2" maxlength="8" placeholder="${dfn()}" value="${S.name}" autocomplete="off"><button class="ndice" type="button" data-a="nmdice" aria-label="隨機想一個名字">🎲</button></div><p class="nmn">💛 牠大約會陪你 ${LS[k]||'10–15'} 年，全家要一起好好照顧牠喔！</p><button class="go" data-a="nmgo">帶牠回家，開始 30 天 →</button></div></div>`;
m.addEventListener('click',e=>{if(e.target===m)m.remove()});app.append(m);const i=$('#nm2'),tg=()=>{$('#ntg').textContent=i.value.trim()||dfn();$$('.nmf .chp button').forEach(x=>x.classList.toggle('on',x.dataset.v==i.value.trim()))};tg();i.addEventListener('input',tg);i.addEventListener('keydown',e=>{if(e.key=='Enter'){setName(i.value);play()}else if(e.key=='Escape')m.remove()});setTimeout(()=>i.focus(),250);burst(innerWidth/2,innerHeight/2)}
/* 取名用的名字庫：前 6 個當選項，骰子從全部裡面隨機挑 */
/* v105 名字庫擴充：自然天氣、個性聲音、可愛疊字、英文名、物品、少量食物，骰子從全部裡面隨機挑 */
const NMS=[
/* 自然與天氣 */'小雲','星星','月亮','彩虹','晴天','小雨','微風','雪球','小樹','森林','海浪','石頭','小葉','花花','露露','極光',
/* 個性與聲音 */'樂樂','皮皮','跳跳','歡歡','乖乖','嘟嘟','咚咚','噗噗','阿勇','小勇','阿樂','小旺','旺財','福氣','元氣','小乖',
/* 可愛疊字 */'毛毛','球球','妞妞','寶寶','圓圓','點點','QQ','朵朵','多多','米米','可可','豆豆',
/* 英文名 */'Lucky','Coco','Max','Lucy','Bella','Teddy','Happy','Sunny','Momo','Kiki','Leo','Toby','Milo','Luna',
/* 物品與想像 */'鈕扣','鈴鐺','小書','毛球','小船','風箏','口哨','小星','燈塔','阿波羅',
/* 食物（少量） */'麻糬','布丁','豆花','湯圓','黑糖','芝麻'];
function stopAll(){$$('.knm').forEach(x=>x.remove());clearInterval(S.iv);clearTimeout(S.at);clearInterval(S.rv);clearTimeout(S.pt);S.pop=0;S.pend=0}
function init(){const p=S.pf,sm=({1:50,2:60,3:75,4:88}[p.athome]||60)-({low:0,high:12}[p.outing]||0),u={1:12,2:40,3:60,5:72}[p.members]||40;
buildSeq();Object.assign(S,{pi:0,day:1,happy:70,health:90,trust:35,stress:10,time:sm,family:Math.max(5,u),money:30000,spent:0,bor:0,flags:[],hist:[],ab:{},sud:0,sudT:0,sp:1,sdDays:plan(),sdDone:[],pop:0,pend:0,ps:null,learn:{},qz:{}});lsave();clearInterval(S.iv);clearTimeout(S.at);clearTimeout(S.pt);clearInterval(S.rv);root.style.setProperty('--t',1)}
function play(r){if(r){clearInterval(S.iv);clearTimeout(S.at);clearTimeout(S.pt);clearInterval(S.rv);S.pop=0;S.pend=0;S.ps=null;if(S.sp==null)S.sp=1;root.style.setProperty('--t',1/(S.sp||1))}else{init();window.achCheck&&achCheck('start')}S.hold=0;S.gs=null;{const k=B[S.b].k;if(NPH[k]&&!SVP[k])Object.keys(NPH[k]).forEach(p=>{new Image().src=A[k+'_'+p]})}app.innerHTML=nav(2)+`<main class="lf"><section class="lf-scene"><div class="scn" id="scn">${['home','park','play','clinic','bath','dine','train','iplay','entry','htrain','walk','hgroom','salon'].map(k=>`<div class="sl" data-s="${k}" style="background-image:url(${A[k]})"></div>`).join('')}<div class="glt" aria-hidden="true"></div><div class="gst" id="gst" aria-live="polite"></div><div class="dogw" id="dw"><img class="dog" src="${A[npose(SEQ[S.pi]||{},scene(S.day))||B[S.b].k]}" alt="${S.b}"></div></div><div class="hud9"><div class="who"><b>${S.name}</b><small>${B[S.b].en}・${S.b}</small></div><div class="age"><b id="sn"></b><u id="su"></u></div><div class="spd" id="spd">${[[0,"⏸"],[1,"1×"],[2,"2×"],[4,"4×"]].map(([v,l])=>`<button class="${v==S.sp?"on":""}" data-a="spd" data-v="${v}" aria-label="${v?"自動翻頁 "+v+" 倍速":"手動翻頁"}">${l}</button>`).join("")}</div></div><div class="sts" id="hud"></div><div class="tkb9"><span>DAY <b id="tkd">01</b>/ 30<em id="tkp">已完成 0%</em></span><div class="tkb" id="tk"></div></div></section><aside class="pad9"><div class="cal"><div class="pile"></div><div class="rg"><i></i><i></i><i></i><i></i></div></div></aside></main>`;
hud(1);const l=leaf(S.pi);l.classList.add('drop');$('.cal').append(l);nar(S.day);sched();window.ptStart&&ptStart();window.ptDay&&ptDay(S.day);rsave(SEQ[S.pi].t=='f'?'end':'play');scrollTo(0,0)}
/* v106 「一生」狗狗的站位：每個場景在圖上挑一塊空地（u、v＝腳底在原圖的橫、直位置比例，k＝大小倍率），
   盡量不遮到家具和道具，並配合任務（診所站在診療台上、吃飯在碗旁邊、在家睡覺就睡在狗窩）。
   依實際畫面大小換算（背景是 cover、垂直對齊 84%），再夾在畫面內：不切出左右邊、不被上方資訊列和下方數值列、日期列擋住。 */
const DPOS={home:[.62,.93,.9],park:[.36,.93,.95],play:[.42,.76,.85],clinic:[.8,.68,.8],bath:[.66,.97,.85],dine:[.33,.84,.85],train:[.36,.97,.9],iplay:[.56,.98,.85],entry:[.66,.92,.9],htrain:[.42,.6,.8],walk:[.36,.9,.9],hgroom:[.42,.6,.8],salon:[.5,.62,.8]},
DPOSZ={home:[.17,.84,1]},
/* v137 依每天的任務內容，把狗狗放到場景裡對應的地方（沒列的用上面場景預設位置）：
   [x, 腳的位置 y, 大小]；B＝客廳狗床。v138 不裁切插圖：洗澡日站在浴缸旁的地墊上，整隻狗都看得到 */
TPOS=(()=>{const B=[.19,.86,1],P={bed:'a06 a28 t14 t25 t28 g30 o05 o13 o14 o26',
'.45,.96,.9':'a02 a29 a30 t23 t30 o06 o25 o30','.5,.94,.9':'t02 t07 t29 g21 g25 o18 o29','.3,.96,.9':'t03 o04','.8,.83,.85':'a25 o28','.5,.73,.72':'t13',
'.57,.9,.85':'o02 o09 o16 o19 o23','.74,.9,.85':'o03 o10 o24','.72,.95,.85':'t04','.28,.94,.85':'a15',
'.25,.9,.95':'a05 a10 t18','.45,.93,.95':'a09 a12 o17','.68,.92,.9':'a24',
'.56,.88,.85':'a11','.62,.93,.85':'a18',
'.6,.66,.8':'o11','.48,.96,.85':'a27',
'.82,.97,.85':'g13','.5,.97,.85':'g05 g06 g11 g12 g14 g19 g20','.62,.97,.85':'g28',
'.45,.9,.85':'a07 t12','.7,.93,.85':'a14 a26','.42,.96,.85':'a03 a19 a21',
'.42,.96,.9':'t06','.52,.96,.9':'t11 t15','.56,.9,.85':'t22','.72,.95,.9':'t26',
'.6,.89,.9':'t05 t17','.48,.95,.9':'t19',
'.26,.88,.9':'a13 t10','.5,.9,.9':'a17 a23 t09 t24 o12',
'.36,.97,.9':'g07 g26 g29','.28,.95,.85':'g08 g27'},o={};
Object.entries(P).forEach(([p,ids])=>{const v=p=='bed'?B:p.split(',').map(Number);ids.split(' ').forEach(i=>o[i]=v)});return o})(),SIMG={train:[2000,1761],iplay:[2000,1761],entry:[2000,1761],htrain:[2000,1761],walk:[2000,1761],hgroom:[2000,1761],salon:[2000,1761]};
/* v142 每一天的鏡頭和光線：同一張場景圖，依任務拉近到不同角落（狗床、碗旁、門口…），並換成當天的時間、天氣或心情的顏色，連續幾天看起來不會一樣。
   寫法「光線:放大倍率[:F 場景左右相反][:x,腳y,大小]」；F 只用在戶外、浴室、美容、診所、飲食區，客廳和玄關方向固定。 */
const SHOT=(()=>{const o={};Object.entries({
a:'am:1 noon:1.4::.76,.92,.9 rose:1.25 am:1.15 leaf:1.4 night:1.5 gold:1 sky:1.1 noon:1.2:F dusk:1 noon:1.1 gold:1.35:F hot:1 cosy:1.35 cosy:1.2 am:1.3::.6,.9,.9 leaf:1:F dusk:1.25:F rain:1 dusk:1.3 mint:1.3 grey:1.35 dusk:1.2 am:1.2 day:1.4 gold:1.15 mint:1:F night:1.5 rose:1.2 cosy:1.5',
t:'am:1 noon:1.4::.74,.92,.9 mint:1.5 cosy:1.2 grey:1.2 noon:1.1 gold:1 leaf:1.1 am:1 dusk:1.2:F rose:1.3 gold:1.2 grey:1.45 dusk:1.5 mint:1 am:1.2 noon:1 leaf:1.3:F dusk:1.25 gold:1.35::.76,.93,.9 grey:1.4 noon:1.3 day:1.3 dusk:1 night:1.4 rose:1.1 night:1.15 cosy:1.3::.7,.93,.9 rose:1 cosy:1.5',
g:'am:1 rose:1 gold:1.3:F mint:1.3 sky:1 leaf:1.4:F noon:1.1 rose:1.1 grey:1.35:F am:1.15 dusk:1.2 sky:1.1 cosy:1.35 mint:1:F gold:1 am:1.3:F leaf:1.4 noon:1.25:F grey:1.2 mint:1.4:F grey:1.35 noon:1 dusk:1.2:F gold:1.4 grey:1.5 mint:1.2 dusk:1.1 leaf:1.15:F rose:1.3:F night:1.4',
o:'am:1 gold:1.1 sky:1.35:F mint:1.5 night:1.5 noon:1 rose:1.3 sky:1 am:1.3:F mint:1.1 leaf:1.25:F leaf:1 grey:1.35 dusk:1.5 gold:1.35 am:1 dusk:1.1 grey:1.5 dusk:1.3:F mint:1:F night:1.1 noon:1.4 cosy:1.15 sky:1.3:F am:1.3 night:1.4 sky:1.2 gold:1.4 rose:1.1 cosy:1.5'
}).forEach(([k,s])=>s.split(' ').forEach((x,i)=>{const [m,z,f,p]=x.split(':');o[k+String(i+1).padStart(2,'0')]={m,z:1+(z-1)*.7,f:f=='F',p:p?p.split(',').map(Number):null}}));return o})(),
/* 日曆頁上的時間文字跟著光線走 */
MDM={am:'早晨',leaf:'早晨',mint:'早晨',sky:'早晨',noon:'午後',gold:'午後',rose:'午後',grey:'午後',hot:'午後',day:'午後',rain:'雨天',dusk:'黃昏',cosy:'夜晚',night:'夜晚'},
/* 回憶錄、報告的小照片用同一天的角落 */
shotBg=(id,sn,url,mn=1.25)=>{const h=(D.C4S||{})[id]==sn&&SHOT[id],u=url||A[sn]||A.home;if(!h)return `background-image:url(${u})`;const p=h.p||TPOS[id]||DPOS[sn]||DPOS.home;return `background-image:url(${u});background-size:${Math.round(Math.max(mn,h.z)*100)}% auto;background-position:${Math.round(p[0]*100)}% 84%`};
/* v128 狗狗跟著四個階段長大：體型（幼犬小一點，長大後正常）、場景光線（早晨→白天→午後→黃昏）、高齡期毛色變淡、動作變慢；
   客廳（home）出現那個階段會用到的生活用品（assets/props，來自「插圖小物件」）；換階段時，場景上方淡入一行階段說明（不用多按）。 */
const GROW=[.86,.95,1,1],GSTG=[['大約 0～1 歲','牠剛到新家，每天都在認識環境','🏠'],['大約 1～3 歲','時間往前跳！牠長成年輕狗狗了','⏰'],['大約 3～8 歲','又過了幾年，牠長大成熟了','🩺'],['8 歲以後','牠變老了，需要更溫柔的照顧','🌙']],
GPROP=0;/* v131 拿掉客廳裡的生活用品小物件 */
function grow(si,sn){const sc=$('#scn');if(!sc)return;sc.dataset.g=si;

if(S.gs!==si){const first=S.gs==null;S.gs=si;const g=$('#gst');if(g){{const hb=$('.hud9'),sr=sc.getBoundingClientRect();if(hb){const r=hb.getBoundingClientRect();g.style.top=Math.round(Math.max(12,r.bottom-sr.top+10))+'px'}}g.innerHTML=`<small>${GSTG[si][2]} ${SH[si]}・${GSTG[si][0]}</small><b>${GSTG[si][1]}</b>`;g.classList.remove('on');void g.offsetWidth;g.classList.add('on');clearTimeout(grow.t);grow.t=setTimeout(()=>g.classList.remove('on'),first?3600:4200)}}}
/* v148 場景裡不想被狗狗擋住的東西：[左,上,右,下,重要程度]（原圖比例）。placeDog 會在當天站位附近左右找一塊最空的地方。
   狗狗本來就要站在上面的東西（狗床、地墊、診療台、美容桌）不列入。 */
const OBS={home:[[.22,.5,.8,.73,1],[.8,.85,1,.97,2],[0,.71,.34,.91,1.6],[.18,.87,.5,.97,1.2]],park:[[.53,.6,.86,.83,1.6],[0,.58,.43,.76,.4],[.32,.3,.58,.55,1],[.85,.2,1,.8,.6]],play:[[.3,.8,.39,.89,1.2],[.45,.83,.62,.91,1.2],[.63,.9,.83,.97,1.2],[.75,.74,1,.88,1.2],[.53,.15,1,.52,.8]],
clinic:[[.2,.32,.42,.52,1],[.59,.13,.77,.39,1],[.02,.65,.28,.95,1]],bath:[[.12,.57,.73,.87,1],[.5,.17,.72,.57,1],[.83,.72,1,.87,1.2]],dine:[[.4,.62,.79,.76,2],[.05,.77,.16,.88,1],[.2,.82,.4,.91,1],[0,.2,.3,.76,.5],[.79,.16,1,.71,.9]],
train:[[.24,.61,.7,.77,1.2],[.33,.3,1,.61,.8],[.84,.67,1,.85,1.2]],iplay:[[0,.38,.46,.61,1],[.34,.57,.56,.78,1.2],[.62,.35,.9,.68,1],[.8,.77,.97,.88,1.6]],entry:[[0,.55,.45,.86,1],[.15,.25,.42,.53,1.2],[.58,.58,1,.81,.5]],
htrain:[[.55,.27,.78,.48,1.4],[.37,.07,.93,.23,1],[.55,.54,.68,.6,1.2],[.76,.4,1,.83,1]],hgroom:[[.55,.27,.78,.48,1.4],[.37,.07,.93,.23,1],[.55,.54,.68,.6,1.2],[.76,.4,1,.83,1]],walk:[[.45,.07,.56,.6,.8],[.5,.42,.74,.55,1],[.25,.18,.38,.5,.6],[.58,.83,1,1,1.6]],salon:[[.06,.5,.2,.85,1],[.54,.14,.75,.55,1],[.75,.03,1,.48,1],[.85,.55,1,.83,1],[.28,.2,.52,.4,.8]]};
function placeDog(sn,np){const sc=$('#scn'),dw=$('#dw'),im=dw&&$('img',dw);if(!sc||!im)return;
const k0=B[S.b].k,z=np==(SVP[k0]&&SVP[k0].z)||/_sleep$/.test(np),tid=(SEQ[S.pi]||{}).id,own=tid&&D.C4S&&D.C4S[tid]==sn,sh=(own&&SHOT[tid])||{z:1},tp=own&&(sh.p||TPOS[tid]),[u0,v,k]=(z&&DPOSZ[sn])||tp||DPOS[sn]||DPOS.home,fix=(sn=='home'&&u0<.2)||(z&&sn=='home'),Z=sh.z,bust=dw.dataset.bust=='1';
dw.style.height=(parseFloat(nph(np,64))*k*Math.sqrt(Z)*(bust?.82:1)*GROW[sg(S.day)]).toFixed(1)+'%';dw.dataset.h=parseFloat(dw.style.height);dw.dataset.f=sh.f?1:'';sc.dataset.m=sh.m||'';
/* v147 場景一律用插圖原本的顏色：拿掉每天的光線色罩（MOOD）和各階段色罩（.glt） */
const go=()=>{const W=sc.clientWidth,H=sc.clientHeight;if(!W||!H)return;const [iw,ih]=SIMG[sn]||[2079,1831],s=Math.max(W/iw,H/ih)*Z,
sr=sc.getBoundingClientRect(),hb=$('.hud9'),tb=$('.tkb9'),st=$('#hud');
let top=8,bot=H-8;if(hb){const r=hb.getBoundingClientRect();top=Math.max(top,r.bottom-sr.top+6)}
[tb,st].forEach(e=>{if(!e)return;const r=e.getBoundingClientRect();if(r.width&&r.top-sr.top>H*.5)bot=Math.min(bot,r.top-sr.top-6)});
/* 鏡頭：以狗狗站的位置為中心拉近，圖一定蓋滿畫面 */
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ph=innerWidth<=900,rg=v<.75&&({salon:[.45,.63],hgroom:[.26,.6],htrain:[.26,.6],clinic:[.42,.88]})[sn],anc=fix||rg,tx=W*(ph?anc?.6:.72:.5),mg=Math.max(16,W*.045),
oy=Z>1||ph?cl(bot-10-v*ih*s,H-ih*s,0):(H-ih*s)*.84,oxAt=u=>Z>1?cl(tx-u*iw*s,W-iw*s,0):(W-iw*s)*(ph?.72:.5),sl=$('.sl[data-s="'+sn+'"]',sc);
/* 狗狗大小：太扁的趴睡姿勢加寬一點，太高、太寬的收進畫面 */
const rt=im.naturalWidth&&im.naturalHeight?im.naturalWidth/im.naturalHeight:1.1,room=bot-top;
let ih2=dw.dataset.h/100*H;if(ih2*rt<W*.3)ih2=Math.min(ih2*1.3,W*.3/rt);if(ph)ih2=Math.max(ih2,room*(rt>1.6?.62:.96));ih2=Math.min(ih2,room*(ph?1:.64),W*(ph?.46:.58)/rt);
dw.style.height=ih2.toFixed(1)+'px';const iw2=ih2*rt;
/* 站位：在當天位置左右各 .22 內，挑擋到最少東西的地方（離原位越遠扣越多分） */
const ob=(OBS[sn]||[]).map(o=>sh.f?[1-o[2],o[1],1-o[0],o[3],o[4]]:o),at=u=>{const ox=oxAt(u);let x=cl(ox+u*iw*s-iw2/2,ph&&!anc?Math.max(mg,W*.46):mg,W-iw2-mg),y=Math.min(bot,Math.max(top+ih2,oy+v*ih*s));
if(st){const r=st.getBoundingClientRect(),sb=r.bottom-sr.top,sx=r.right-sr.left;if(r.width&&r.top-sr.top<H*.5&&y-ih2<sb&&x<sx+10)x=Math.min(W-iw2-mg,sx+10)}
let c=0;ob.forEach(o=>{const L=ox+o[0]*iw*s,R=ox+o[2]*iw*s,T=oy+o[1]*ih*s,B=oy+o[3]*ih*s,a=Math.min(R,x+iw2*.92)-Math.max(L,x+iw2*.08),b=Math.min(B,y)-Math.max(T,y-ih2*.96);if(a>0&&b>0)c+=o[4]*a*b/Math.min((R-L)*(B-T),iw2*ih2)});return{u,ox,x,y,c}};
const u1=sh.f?1-u0:u0,R0=rg?(sh.f?[1-rg[1],1-rg[0]]:rg):[.1,.92];let best=at(cl(u1,R0[0],R0[1]));if(!fix)for(let d=.02;d<.23;d+=.02)[d,-d].forEach(q=>{const p=u1+q;if(p<R0[0]||p>R0[1])return;const n=at(p);n.c+=d*.9;if(n.c<best.c-.02)best=n});
const {ox,x,y}=best;dw.dataset.c=best.c.toFixed(2);sc.style.setProperty('--dt',Math.round(H-y+ih2)+'px');sc.style.setProperty('--dx',Math.round(x+iw2/2)+'px');sc.dataset.side=x+iw2/2<W*.5?'l':'r';
if(sl){sl.style.backgroundSize=(iw*s).toFixed(1)+'px '+(ih*s).toFixed(1)+'px';sl.style.backgroundPosition=(sh.f?W-iw*s-ox:ox).toFixed(1)+'px '+oy.toFixed(1)+'px';sl.style.transform=sh.f?'scaleX(-1)':''}
dw.style.right='auto';dw.style.width=Math.ceil(iw2)+'px';dw.style.left=Math.round(x)+'px';/* 半身圖（SVB）：切口靠在下方日期列／數值列的上緣、稍微藏在列的後面，看起來像從列後面探出來，不會被列整個蓋住 */
dw.style.bottom=Math.round(bust?H-bot-2:H-y)+'px'};
go();if(!im.complete)im.addEventListener('load',go,{once:true});clearTimeout(placeDog.t);placeDog.t=setTimeout(go,350)}
addEventListener('resize',()=>{if($('#dw')&&$('#scn')&&$('.lf')){const it=SEQ[S.pi]||{},sn=S.ps||scene(S.day),dw=$('#dw');placeDog(sn,dw.dataset.p||npose(it,sn))}});
function hud(first){const si=sg(S.day),sn=S.ps||scene(S.day);$('#sn').textContent=AGE[Math.min(S.day,30)-1]||'<1';$('#su').textContent=SH[si];
$('#tk').innerHTML=Array.from({length:30},(_,i)=>`<i class="${i+1<S.day?'d':i+1==S.day?'c':''} ${FS.includes(i+1)?'s':''}">${i+1}</i>`).join('');$('#tkd').textContent=String(Math.min(S.day,30)).padStart(2,'0');{const tp=$('#tkp');if(tp)tp.textContent='走過 '+Math.round((Math.min(S.day,31)-1)/30*100)+'%'}
$$('.sl').forEach(x=>x.classList.toggle('on',x.dataset.s==sn));grow(si,sn);
{const dw=$('#dw'),im=dw&&$('img',dw);if(im){let np=npose(SEQ[S.pi]||{},sn);if(S.happy<40||S.health<40)np=npLow(np);const src=A[np];if(im.getAttribute('src')!==src){im.setAttribute('src',src)}dw.style.height=nph(np,46);dw.dataset.bust=SVB.includes(np)?1:'';dw.dataset.p=np;placeDog(sn,np)}}$('#scn').classList.toggle('sd',S.pop==1);{const cur=S.pi==SEQ.length-1?3:2;$$('#app .dk.st').forEach((x,i)=>{x.classList.toggle('on',i==cur);x.classList.toggle('done',i<cur);x.classList.toggle('locked',i>cur)})}
if(first)$('#hud').innerHTML=[['健康','#7C9A68'],['心情','#DE7228'],['信任感','#E49BB9']].map(([k,c])=>`<div><small>${k}</small><em><i style="background:${c}"></i></em><b></b></div>`).join('')+'<div><small>累計花費</small><b class="mn"></b></div>';
const c=$$('#hud>div'),vals=[S.health,S.happy,S.trust,S.spent],old=S.dv||vals;S.dv=vals.slice();
vals.forEach((n,i)=>{const cell=c[i],b=$('b',cell),o=old[i],fm=v=>i<3?Math.round(v):'NT$ '+Math.round(v).toLocaleString();if(i<3)$('i',cell).style.width=n+'%';if(first||o===n){b.textContent=fm(n);return}
cell.classList.remove('up','dn');void cell.offsetWidth;cell.classList.add(i<3&&n>o?'up':'dn');const t0=performance.now(),dur=800/(S.sp||1);(function f(now){const k=Math.min(1,(now-t0)/dur);b.textContent=fm(o+(n-o)*k);if(k<1)requestAnimationFrame(f)})(t0)});
$('#dw').className='dogw '+(S.happy<40||S.health<40?'sad':S.happy>=75?'hp':'')}
function pop(i,v,t,cls){const c=$$('#hud>div')[i];$$('u',c).forEach(x=>x.remove());if(v)c.insertAdjacentHTML('beforeend',`<u class="${cls||(v>0?'p':'n')}">${t||(v>0?'+':'−')+Math.abs(v)}</u>`)}
const ORN='<svg class="orn" viewBox="0 0 200 70" aria-hidden="true"><polygon points="0,70 50,18 90,70" fill="#9FA34F"/><polygon points="50,18 90,70 30,70" fill="#7E8A3C"/><polygon points="70,70 120,28 170,70" fill="#F09A55"/><polygon points="120,28 170,70 110,70" fill="#D9722A"/><polygon points="140,70 175,40 200,70" fill="#EF8F78"/></svg>';
function leaf(pi){const it=SEQ[pi],d=it.d,el=document.createElement('article');el.className='leaf';const si=sg(d),q=it.t=='q'?EV(it.id):null,sd=0,bn=B[S.b].n,
hdr=(ic,tp)=>`<div class="lh"><div><div class="ic">${ic}</div><div class="mt">${SG[si][0]} · DAY ${FS[si]}–${SG[si][2]}</div><div class="tm ${sd?'sd':''}">${sd?'● 突然發生的事情':'◐ '+(MDM[(SHOT[it.id]||{}).m]||MD[d%4])} · ${tp}</div></div><div class="dy${it.t=='t'?' gh':''}"><small>DAY</small><b>${String(d).padStart(2,'0')}</b></div></div>`;
if(it.t=='f'){const sc=(S.health+S.happy)/2,ln=sc>=75?'牠的一生沒有什麼大事，只是每一天，你都把牠放在心上。':sc>=50?'這一生裡有幾次你慢了一步，但你一直在，牠都看見了。':'這段路比你想的還要辛苦。這不是失敗：陪一隻狗走完一生，本來就不簡單。';
el.innerHTML=`${hdr('★','回顧')}<h2>${S.name} 的一生</h2><p class="sc">${ln}</p><div class="btns"><button class="tr2" data-a="memo">翻開我們的回憶錄 →</button></div>`;return el}
if(it.t=='t'){const x=it.x||D.t[it.i],tp=it.x?it.x.tip:(D.tip||[])[it.i];el.dataset.k='t';el.dataset.du=it.x?(it.d>=29?9000:7000):it.i>=6?9000:tp?7000:3600;el.innerHTML=`${hdr(x.ic,x.tp)}<div class="tw"><h2 class="tt2">${x.t}</h2><p class="tb">${fill(x.b)}</p>${tp?`<p class="ttip"><b>小知識</b>${fill(tp)}</p>`:''}</div>${ORN}<div class="pz"></div>`;return el}
const tag=TG[q.id],ec=E[q.id]&&E[q.id](),ex=(D.b4[q.id]||[]).filter(x=>S.ex.includes(x[0])).map(x=>x[1]),notes=[ec,...ex,tag&&bn[tag]].filter(Boolean),U={money:'花照顧狗狗的錢',time:'花時間',delay:'晚點再說'};
el.dataset.id=q.id;if(sd)el.dataset.sd=1;
el.innerHTML=`${hdr(q.icon,q.topic)}${sd?'<div class="tmr"><span>突然發生的事情・15 秒內決定</span><em><i></i></em><b>15</b></div>':''}<h2>${q.title}</h2><p class="sc">${fill(SC[q.id]?SC[q.id]():q.scene)}</p>${notes.length?`<p class="nt">${notes.join('<br>')}</p>`:''}<p class="tdo"><i>🎯</i><span><small>今天的任務</small>${q.task||'選出你覺得最好的照顧方式'}</span></p><div class="ops">${shuf(q.options.map((o,i)=>[o,i])).map(([o,oi],k)=>`<button class="opt" data-a="pick" data-i="${oi}"><i>${'ABC'[k]}</i><span><b>${fill(o.label)}</b><em>${(D.C4S||{})[q.id]?((o.fx||{}).money<0?'會花照顧狗狗的錢':''):o.uses.map(u=>U[u]).filter(Boolean).join(' · ')}</em></span></button>`).join('')}</div>`;return el}
function arm(l){clearInterval(S.iv);if(!l.dataset.sd)return;const st=Date.now();S.iv=setInterval(()=>{const r=Math.max(0,15-(Date.now()-st)/1000);$('.tmr i',l).style.width=r/15*100+'%';$('.tmr b',l).textContent=Math.ceil(r);if(r<=0){clearInterval(S.iv);const e=D.q.find(q=>q.id==l.dataset.id),i=e.options.findIndex(o=>o.uses.includes('delay'));pick($$('.opt',l)[i<0?2:i],1)}},100)}
/* v146 每天的數值變化依「這一天學的是哪一種照顧」決定（飲食、醫療主要影響健康，陪伴、訓練主要影響心情和信任感）；還可以的做法小幅增加，選錯只少一點點，而且不會低於 25，讓孩子有機會慢慢補回來。o.fx 保留給回憶錄、成就判斷 */ const WT={A:[[5,3,2],[-4,-2,-2]],B:[[4,3,3],[-3,-3,-2]],C:[[4,5,2],[-3,-4,-2]],D:[[1,5,4],[-1,-4,-4]],E:[[2,3,5],[-2,-3,-4]],F:[[5,1,3],[-5,-1,-2]]}; function dayFx(e,o){const oi=e.options.indexOf(o),w=WT[(e.options[0]||{}).ability]||WT.D,v=oi==0?w[0]:oi==1?[1,1,1]:w[1],ad=(x,n)=>n<0?Math.min(x,Math.max(25,x+n)):cl(x+n);S.health=ad(S.health,v[0]);S.happy=ad(S.happy,v[1]);S.trust=ad(S.trust,v[2]);const m=(o.fx||{}).money;if(m<0)S.spent+=Math.round(-m*B[S.b].z/50)*50;if(o.ability)S.ab[o.ability]=(S.ab[o.ability]||0)+1;return false} function apply(e,o,late){if((D.C4S||{})[e.id])return dayFx(e,o);const b=B[S.b],tag=TG[e.id],De={act:b.e,alone:6-b.a,care:b.g}[tag],fx={...o.fx};
if(De!=null){if(o.uses.includes('delay')){fx.happy=(fx.happy||0)-(De-2)*2;fx.health=(fx.health||0)-Math.max(0,De-3)*2;fx.stress=(fx.stress||0)+Math.max(0,De-3)}else if(o.uses.includes('time'))fx.happy=(fx.happy||0)+Math.max(0,De-3)}
if(late)fx.happy=(fx.happy||0)-3;fx.happy=Math.round((fx.happy||0)*1.8);fx.health=Math.round((fx.health||0)*1.8+fx.happy*.25);if(fx.money<0)fx.money=-Math.round(-fx.money*b.z/50)*50;
const hp=o.helper&&S.family>=50;if(hp&&fx.time)fx.time=Math.round(fx.time*.6);
S.health=cl(S.health+(fx.health||0));S.happy=cl(S.happy+(fx.happy||0));S.stress=cl(S.stress+(fx.stress||0));S.time=cl(S.time+(fx.time||0));
S.money+=fx.money||0;if(fx.money<0)S.spent-=fx.money;if(S.money<0){S.bor-=S.money;S.money=0}
S.trust=cl(S.trust+(o.ability?8:o.uses.includes('delay')?-6:2)-(late?3:0));(o.flags||[]).forEach(x=>S.flags.push(x));
if(o.ability)S.ab[o.ability]=(S.ab[o.ability]||0)+1;if(e.kind=='sudden'){S.sudT++;if(o.ability)S.sud++}
return hp}
function burstDog(bad){const r=$('#dw').getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,bad)}
/* v146 同一種類型的兩隻狗也不一樣：在內容相關的那幾天，用原本的犬種照顧小檔案提醒 */ const NTC={a08:'cost',a12:'act',a22:'alone',t06:'train',t08:'act',t14:'alone',t22:'train',g03:'care',g08:'care',g12:'act',g22:'cost',o06:'act',o07:'alone',o08:'cost',o21:'cost'}; function nar(d){const it=SEQ[S.pi];if(!it||it.t!='q')return;const q=EV(it.id),tg=q&&(TG[q.id]||NTC[q.id]),n=tg&&B[S.b].n[tg];if(n)setTimeout(()=>say('<p>'+n+'</p>',1),500)}
function say(x,raw){const sc=$('#scn');if(!sc)return;$$('.bub',sc).forEach(v=>v.remove());const d=document.createElement('div');d.className='bub';if(raw)d.innerHTML=x;else d.textContent=fill(x);sc.append(d);setTimeout(()=>d.remove(),7000)}
function pick(btn){const lf=btn.closest('.leaf'),ops=btn.parentNode;if(ops.classList.contains('dn'))return;ops.classList.add('dn');
const e=D.q.find(q=>q.id==lf.dataset.id),oi=+btn.dataset.i,o=e.options[oi],h0=S.health+S.happy,v0=[S.health,S.happy,S.trust],hp=apply(e,o);(S.hist=S.hist||[]).push({d:S.day,e,o});window.achCheck&&achCheck();
$$('.opt',ops).forEach(x=>x.classList.add(x==btn?'on':'off'));
say(o.result+(hp&&o.helper?'（'+o.helper+'）':''));hud();burstDog(S.health+S.happy<h0);
/* 選完不自動翻頁：先讓玩家看到數值和狗狗表情變化，再跳出知識說明視窗，按「我懂了」才翻到下一天 */
clearTimeout(S.at);const dv=[S.health,S.happy,S.trust].map((v,i)=>Math.round(v-v0[i]));
/* 學習紀錄：哪一天學了哪一題、當天有沒有選對；「已閱讀」要等看完小知識按「我懂了」才算 */
(S.learn=S.learn||{})[e.id]={d:S.day,ok:oi==0?1:0,read:1};lsave();rsave('play');
/* v98：選完在場景右上角的空白處跳出小知識小視窗，約 2.5 秒自動消失；翻頁照原本：停一下就自動翻到下一天 */
{const k=(D.k||{})[e.id]||{};const FXN=['❤️ 健康','😊 心情','🤝 信任感'],fl=dv.map((v,i)=>v?`<span>${FXN[i]} ${v>0?'+':'−'}${Math.abs(v)}</span>`:'').join('');if(k.why)kTip(oi,`<q>${fill(o.result)}</q>`+fill(k.why)+(oi&&k.next?`<small>👉 更好的做法：${fill(k.next)}</small>`:''),fl)}
/* v146 停留時間依文字長度（選對約 4 秒，其他約 6 秒），讓孩子讀得完；1×／2×／4× 會加快，⏸ 會停住 */ {const T=oi==0?4200:6200;let p=0,last=Date.now();clearInterval(S.wt);S.wt=setInterval(()=>{if(!lf.isConnected||lf.classList.contains('tear')){clearInterval(S.wt);return}const n=Date.now();if(S.sp)p+=(n-last)*S.sp;last=n;const kt=$('.ktip');if(kt)kt.classList.toggle('ps',!S.sp);if(p>=T){clearInterval(S.wt);tear(lf)}},80)}}
function kTip(oi,t,fl){const ok=oi===0,sc=$('#scn');if(!sc)return;$$('.ktip').forEach(x=>x.remove());const d=document.createElement('div');d.className='ktip'+(ok?' ok':'');d.setAttribute('role','status');d.innerHTML=`<b>${ok?'🌟 做得很好！':oi==1?'👍 還可以更好':'💡 沒關係，換個方法'}</b><span>${t}</span>${fl?`<em>${fl}</em>`:''}<i>已暫停・按上方 1× 繼續</i>`;sc.append(d)}
/* 知識說明彈跳視窗：放在 body 底下；關閉（我懂了／Esc）就翻到下一天 */
function knowPop(lf,html,id){const m=document.createElement('div');m.className='knm';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','知識說明');m.innerHTML=html;
const d0=S.day,fin=()=>{m.remove();tear(lf);dayDone(d0)};
/* 看完小知識：有小挑戰的日子先玩小挑戰，沒有就直接完成今天的任務 */
const done=()=>{const L=S.learn&&S.learn[id];if(L){L.read=1;lsave()}if(CH[id]&&!m._ch){m._ch=1;chPlay(m,CH[id],fin);return}fin()};
m.addEventListener('click',ev=>{if(ev.target.closest('.kn-go'))done()});m.addEventListener('keydown',ev=>{if(ev.key=='Escape'&&!m._ch)done()});
document.body.append(m);const g=$('.kn-go',m);g&&g.focus({preventScroll:true})}
/* ===== 小挑戰（4 天）：點選找出正確的項目，按「檢查」看答案和理由。只用來練習，不影響健康、心情、羈絆或花費 =====
   [圖示, 名稱, 是不是正確答案, 一句理由] */
const CH={
r_safezone:{t:'🔍 找一找：哪些東西要先收好？',h:'點一點，把對狗狗危險的東西找出來（不只一個喔）',it:[['🔌','電線',1,'咬電線可能會被電到'],['🩴','拖鞋',1,'咬碎吞下去，可能卡在肚子裡'],['💊','人吃的藥',1,'人的藥對狗狗可能有毒'],['🍫','巧克力',1,'巧克力對狗狗有毒'],['🛍️','塑膠袋',1,'鑽進去會悶住，吞下去也很危險'],['🧸','狗狗玩具',0,'這是給牠咬的，可以放著'],['🥣','狗碗',0,'牠吃飯要用的'],['🛏️','狗床',0,'這是牠休息的地方']]},
r_shop:{t:'🛒 購物清單：現在真的需要哪些？',h:'點一點，選出「現在該補」的東西',it:[['🍚','飼料（快吃完了）',1,'主食一定要先補'],['🧻','便便袋（用完了）',1,'散步撿便便要用'],['🧴','狗狗沐浴乳（用完了）',1,'洗澡要用狗狗專用的'],['🧸','第 10 個玩具',0,'家裡玩具已經很多了'],['🍪','一大箱零食',0,'零食吃太多會變胖、不吃正餐'],['👗','漂亮的衣服',0,'不是必需品，可以先不買']]},
r_appetite:{t:'📝 觀察紀錄：要記下哪些事給獸醫看？',h:'點一點，選出對判斷健康有幫助的紀錄',it:[['💧','每天喝多少水',1,'喝水變多是很重要的線索'],['🍚','每餐吃多少',1,'吃得變少也要記下來'],['🚽','尿尿幾次',1,'可以幫獸醫判斷身體狀況'],['⚖️','體重有沒有變',1,'體重變化代表身體在改變'],['🎨','牠喜歡的顏色',0,'和健康沒有關係'],['📺','牠愛看的電視',0,'和健康沒有關係']]},
e_abnormal:{t:'🏥 要帶牠去看醫生，準備什麼？',h:'點一點，選出看醫生要帶的東西（要請大人陪你去喔）',it:[['🦮','牽繩或外出籠',1,'安全地帶牠出門'],['📒','健康手冊（打針紀錄）',1,'醫生可以看牠以前的紀錄'],['📝','你觀察到的狀況',1,'什麼時候開始、有沒有吐，都要告訴醫生'],['📞','動物醫院的電話',1,'出發前先打電話，醫院可以先準備'],['🧸','一大箱玩具',0,'看醫生不需要'],['🍪','一大包零食',0,'肚子不舒服時，不要亂餵東西']]}};
function chPlay(m,c,fin){const L=c.it.map((x,i)=>[x,i]).sort(()=>Math.random()-.5),N=c.it.filter(x=>x[2]).length;
m.innerHTML=`<div class="kn kid chg" role="region" aria-label="小挑戰"><div class="kn-top"><b class="kn-v v0">🎯 小挑戰</b><h3 class="kn-t">${c.t}</h3></div><p class="chh">${c.h}</p>
<div class="chi">${L.map(([x,i])=>`<button type="button" class="chc" data-i="${i}" aria-pressed="false"><i>${x[0]}</i><b>${x[1]}</b><small></small></button>`).join('')}</div>
<p class="chr" aria-live="polite"></p><button class="tr2 kn-go chk2" type="button">檢查我的答案</button></div>`;
const box=$('.chg',m);let ok=0;
box.addEventListener('click',e=>{const t=e.target.closest('.chc');if(t&&!ok){const on=t.getAttribute('aria-pressed')!='true';t.setAttribute('aria-pressed',on);t.classList.toggle('on',on);return}
const b=e.target.closest('.chk2');if(!b)return;e.stopPropagation();if(ok){fin();return}ok=1;let hit=0,bad=0;
$$('.chc',box).forEach(x=>{const it=c.it[+x.dataset.i],on=x.classList.contains('on');x.disabled=true;$('small',x).textContent=it[3];
if(it[2]&&on){x.classList.add('good');hit++}else if(it[2]){x.classList.add('miss')}else if(on){x.classList.add('wrong');bad++}});
$('.chr',box).textContent=hit==N&&!bad?`🎉 全部答對！${N} 個都找到了！`:`你找到 ${hit} / ${N} 個${bad?`，有 ${bad} 個其實不用選`:''}。看看每張卡下面的說明吧！`;
b.textContent='完成今天的任務 →';b.focus({preventScroll:true})});
setTimeout(()=>{const f=$('.chc',box);f&&f.focus({preventScroll:true})},50)}
/* 完成今天的任務：畫面上方跳出一下回饋，告訴小朋友完成了第幾天、總共做了幾天的任務 */
function dayDone(d){const n=Object.values(S.learn||{}).filter(x=>x.read).length,tot=SEQ.filter(x=>x.t=='q').length,t=document.createElement('div');t.className='dday';t.setAttribute('role','status');
t.innerHTML=`<i>✅</i><div><b>完成 DAY ${String(d).padStart(2,'0')} 的任務！</b><small>已完成 ${n} / ${tot} 個照顧任務</small>${(()=>{const x=window.achNext&&achNext(d);return x?`<small class="dnx">🐾 再 ${x.left} 天，拿到階段收藏「${x.n}」</small>`:''})()}</div>`;document.body.append(t);setTimeout(()=>t.classList.add('out'),2200);setTimeout(()=>t.remove(),2700)}
/* 知識說明區：結果、為什麼、正確觀念、下次怎麼做；選項 0 是建議做法 */
/* ===== 學習地圖：每日知識 ↔ 必修主題 =====
   每一題知識記兩件事：read 有沒有看完小知識（已閱讀）、ok 當天有沒有選對。
   必修課的測驗另外記在 S.qz：能不能吃／身體語言／迷思翻翻卡記答對題數；牠幾歲／一生花費記有沒有動手練習；家庭分工看配對後排好幾項工作（v131 拿掉親子任務）。
   一題要「已學會」＝看完小知識＋當天選對＋該主題測驗表現良好；只看過不算學會。 */
function qrec(t,ok){const Q=S.qz=S.qz||{},q=Q[t]=Q[t]||{s:0,n:0};if(ok==null)q.p=1;else{q.n++;if(ok)q.s++}lsave();lmapRefresh();window.achCheck&&achCheck()}
function qstat(t){const q=(S.qz||{})[t]||{s:0,n:0};
if(t==5){const n=window.famData?+famData().fa||0:0;return n>=4?{g:1,t:`家庭分工 ${n}/7 ✓`}:{g:0,t:n?`家庭分工 ${n}/7`:'還沒排分工'}}
if(t==0||t==3)return q.p?{g:1,t:'已動手練習 ✓'}:{g:0,t:'還沒練習'};
if(!q.n)return{g:0,t:'還沒測驗'};const r=q.s/q.n;
return q.n<5?{g:0,t:`測驗中 ${q.s}/${q.n}`}:r>=.8?{g:1,t:`測驗良好 ${q.s}/${q.n} ✓`}:{g:0,w:1,t:`再練習 ${q.s}/${q.n}`}}
function lmapHTML(){const L=S.learn||{},ids=Object.keys(L).filter(id=>D.k&&D.k[id]).sort((a,b)=>L[a].d-L[b].d);
const st=id=>{const x=L[id],g=qstat(D.k[id].c).g;return !x.read?['未閱讀','s0']:!x.ok?['待複習','s1']:g?['已學會','s3']:['已閱讀・待測驗','s2']};
const tot=ids.length,cnt=k=>ids.filter(id=>st(id)[1]==k).length;
return `<section class="lmap" id="lmap"><div class="lmh"><div><small>MY LEARNING MAP · 學習地圖</small><h3>你在 30 天裡學過的事</h3><p>每天的小知識都屬於一個必修主題。看完小知識是「已閱讀」；當天選對、再到下面的必修課測驗答得好，才算「已學會」。</p></div>
<div class="lmsum"><span class="s3"><b>${cnt('s3')}</b>已學會</span><span class="s2"><b>${cnt('s2')}</b>待測驗</span><span class="s1"><b>${cnt('s1')}</b>待複習</span><span class="s0"><b>${cnt('s0')}</b>未閱讀</span></div></div>
<div class="lmg">${(D.cs||[]).map((name,c)=>{const my=ids.filter(id=>D.k[id].c==c),q=qstat(c);return `<article class="lmc"><div class="lmt"><b>${name}</b><span class="lq ${q.g?'g':q.w?'w':''}">${q.t}</span></div><p class="lmd">${(D.cd||[])[c]||''}</p>
<ul>${my.length?my.map(id=>{const s=st(id);return `<li><em>DAY ${String(L[id].d).padStart(2,'0')}</em><span>${EV(id).title}</span><i class="${s[1]}">${s[0]}</i></li>`}).join(''):'<li class="no">這個主題還沒有學過的日子</li>'}</ul>
${c==5?'<p class="lmd">配對後的「家庭分工」排好 4 項以上，就算完成。</p>':`<button class="lmgo" data-lm="${c}">去必修課練習 →</button>`}</article>`}).join('')}</div>
${tot?'':'<p class="lmn">還沒有學習紀錄。完成「一生」的 30 天後，這裡會列出你學過的知識。</p>'}<p class="lmn">📌 紀錄會存在這台裝置，重新整理也不會不見；開始新的 30 天時，上一輪的學習紀錄會重新計算（家庭分工和成就會保留）。</p></section>`}
function lmapRefresh(){const el=$('#lmap');if(el)el.outerHTML=lmapHTML()}
/* ===== 評估表：五個學習面向（依這次 30 天真正遇到的事件和選擇計算，不用固定數字） =====
   每個面向列出：已經學會（選到建議做法的那天要記住的重點）、還需要加強（沒選到的那天＋正確做法）、對應的事件、可以回去複習的必修課 */
const LR5=[['🍚','日常照顧',['r_dinner','e_noeat','r_groom','r_shop']],['🎾','陪伴與活動',['r_alone','r_activity','r_social','r_overtime','r_pace','r_final']],['🎓','行為與訓練',['r_safezone','r_potty','e_pee','e_chew']],['🏥','健康與花費',['e_itch','r_checkup','r_appetite','e_abnormal','r_budget','e_medical']],['🏠','家庭與長期責任',['r_family','r_longplan']]];
function lr5HTML(){const H=S.hist||[],d2=d=>String(d).padStart(2,'0'),fa=window.famData?+famData().fa||0:0,
fam=fa?`家庭分工：和家人一起排好 ${fa} / 7 項照顧工作。`:'';
return `<section class="lr5"><div class="sh2"><small>WHAT I LEARNED</small><h3>五個學習面向</h3></div><p class="lr5p">👆 點開每一張，看看你學會了什麼！</p><div class="lr5g">${LR5.map(([ic,nm,ids],ai)=>{
const rows=H.filter(h=>{const k=(D.k||{})[h.e.id];return k&&k.a!=null?k.a==ai:ids.includes(h.e.id)}),ok=rows.filter(h=>h.o===h.e.options[0]),no=rows.filter(h=>h.o!==h.e.options[0]),kk=id=>(D.k||{})[id]||{},
cs=[...new Set(rows.map(h=>kk(h.e.id).c).filter(c=>c!=null))];
return `<details class="lr5c"><summary><h4><i>${ic}</i>${nm}<span class="lr5d" aria-label="${ok.length} / ${rows.length} 次選到建議做法">${rows.map(h=>`<b class="${h.o===h.e.options[0]?'on':''}"></b>`).join('')}</span></h4><span class="lr5s">${rows.length?`🌟 學會 ${ok.length} 件${no.length?`・💪 再練習 ${no.length} 件`:''}`:'這次沒有遇到'}<i>看看 ▾</i></span></summary>
${rows.length?`${ok.length?`<div class="lr5ok"><small>🌟 已經學會</small><ul>${ok.map(h=>`<li>${fill(kk(h.e.id).key||h.e.options[0].label)}</li>`).join('')}</ul></div>`:''}
${no.length?`<div class="lr5no"><small>💪 還可以多學一點</small><ul>${no.map(h=>`<li><em>DAY ${d2(h.d)}</em>${fill(kk(h.e.id).key||h.e.options[0].label)}</li>`).join('')}</ul></div>`:''}
<p class="lr5e"><small>📅 遇到的事件</small>${rows.map(h=>`<span>DAY ${d2(h.d)} ${h.e.title}</span>`).join('')}</p>`:'<p class="lr5n">這次的 30 天沒有遇到這個面向的事件。</p>'}
${nm=='家庭與長期責任'&&fam?`<p class="lr5f">${fam}</p>`:''}
${cs.length?`<div class="lr5r">${cs.map(c=>`<button class="lr5b" data-m="l3" data-lm="${c}">📚 複習：${(D.cs||[])[c]}</button>`).join('')}</div>`:''}</details>`}).join('')}</div>
<p class="lr5w">🏠 養狗要照顧 10 年以上，需要全家一起參與。要和家長討論的事，整理在最後一關的「準備清單」裡。</p></section>`}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-lm]');if(!b)return;const c=+b.dataset.lm;
if(c==5){const p=$('.ptlw');p&&p.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});return}
const t=$(`#ltb [data-l="${c}"]`);if(t){t.click();$('#ltb').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}});
/* 資料檢查：每一題都要有 D.k（缺少時在主控台提醒，畫面仍會顯示結果） */
(D.q||[]).forEach(q=>{const k=(D.k||{})[q.id];if(!k||!k.why||!k.rule||!k.next||!(k.bad||[]).length)console.warn('[知識說明] 缺少或不完整：',q.id)});
function knowHTML(e,oi,dv,hp){const k=(D.k||{})[e.id]||{},
o=e.options[oi],best=e.options[0],V=[['🌟 做得很好！','v0'],['👍 還可以更好','v1'],['🔧 需要調整','v2']][Math.min(oi,2)],bk=B[S.b].k,dimg=A[(KDOG[bk]||[])[Math.min(oi,2)]]||A[bk],
fx=['健康','心情','信任感'].map((n,i)=>dv[i]?`<em class="${dv[i]>0?'up':'dn'}">${['❤️','😊','🤝'][i]} ${n} ${dv[i]>0?'+':'−'}${Math.abs(dv[i])}</em>`:'').join('')||'<em>狀態沒有變化</em>',
pre=(PRE[e.id]||[]).map(id=>SEQ.find(x=>x.t=='q'&&x.id==id)).filter(s=>s&&s.d<S.day).sort((a,b)=>a.d-b.d).map(s=>`DAY ${String(s.d).padStart(2,'0')}「${EV(s.id).title}」`),
row=(n,t,d)=>d?`<div><dt><i>${n}</i>${t}</dt><dd>${d}</dd></div>`:'',
/* 選對：說明為什麼好；選另外兩個：先說這個做法的問題，再告訴他更好的做法 */
why=oi?fill((k.bad||[])[oi-1]||''):'你選對了！'+fill(k.why||''),
/* 下次怎麼做：把要記住的重點用顏色標出來 */
nx=k.next?(k.key&&k.next.includes(k.key)?fill(k.next).replace(fill(k.key),`<mark class="kn-k">${fill(k.key)}</mark>`):fill(k.next)):'',
cs=k.c!=null&&D.cs?(k.c==5?`<p class="kn-c"><b>📚 想學更多？</b>和家人一起把照顧工作分好，誰餵飯、誰散步、誰陪牠看醫生。${k.ch?'（'+k.ch+'）':''}</p>`:`<p class="kn-c"><b>📚 想學更多？</b>最後的「必修課・${D.cs[k.c]}」：${k.ch||''}</p>`):'';
/* 小朋友版，閱讀順序：今天發生了什麼事？→ 狗狗有什麼反應？→ 為什麼這樣做比較好？→ 今天記住這件事！（放最大）；照顧小秘訣、複習、必修課放在下方當補充 */
const mood=['牠看起來很放心、很開心！','牠還好，但沒有很放鬆。','牠有點不安，心情變差了。'][Math.min(oi,2)],key=k.key?fill(k.key):'',ch=(typeof CH!='undefined'&&CH[e.id])?1:0;
return`<div class="kn kid ${V[1]}" role="region" aria-label="照顧小知識"><div class="kn-top"><b class="kn-v ${V[1]}">${V[0]}</b><h3 class="kn-t"><span>${e.icon||''}</span>DAY ${String(S.day).padStart(2,'0')}・${e.title}</h3></div>
<section class="kn-s kn-dog"><img src="${dimg}" alt=""><div><h4>🐶 ${mood}</h4><p>${fill(o.result)}${hp&&o.helper?`（${o.helper}）`:''}</p>${fx?`<span class="kn-fx">${fx}</span>`:''}</div></section>
${why?`<section class="kn-s"><h4>💡 為什麼？</h4><p>${why}</p></section>`:''}
<p class="kn-okl ${oi?'':'y'}">${oi?`✅ 正確做法：<b>${fill(best.label)}</b>`:'✅ 你選的就是正確做法！'}</p>
${oi?'<p class="kn-enc">選錯沒關係，練習就是為了學會！</p>':''}
${key?`<section class="kn-next kn-k1"><h4>⭐ 今天記住</h4><b class="kn-key">${key}</b></section>`:nx?`<section class="kn-next"><h4>⭐ 今天記住</h4><p>${nx}</p></section>`:''}
<details class="kn-dt"><summary>📖 想知道更多</summary><div class="kn-more">${nx&&key?`<p class="kn-rule"><b>下次這樣做</b>${nx}</p>`:''}${k.rule?`<p class="kn-rule"><b>照顧小秘訣</b>${fill(k.rule)}</p>`:''}${pre.length?`<p class="kn-l">🔁 還記得 ${pre.join('、')}學到的事嗎？</p>`:''}${cs}</div></details>
<button class="tr2 kn-go" data-a="tear">${ch?'我懂了！來挑戰小任務 →':'我懂了！完成今天的任務 →'}</button></div>`}
/* 隨機突發事件視窗 */
function plan(){return[]}
function dayStart(){clearTimeout(S.pt);S.pend=0;if(S.sdDays.includes(S.day)&&!S.sdDone.includes(S.day)){S.pend=1;S.pt=setTimeout(showPop,2500+Math.random()*5500)}}
function showPop(){S.pend=0;clearTimeout(S.at);const e=D.s[S.sdDays.indexOf(S.day)];if(!e)return;S.sdDone.push(S.day);S.pop=1;S.ps=SCN[e.id]||'home';hud();
const ec=E[e.id]&&E[e.id](),ex=(D.b4[e.id]||[]).filter(x=>S.ex.includes(x[0])).map(x=>x[1]),tag=TG[e.id],notes=[ec,...ex,tag&&B[S.b].n[tag]].filter(Boolean),U={money:'花照顧狗狗的錢',time:'花時間',delay:'晚點再說'};
const m=document.createElement('div');m.className='pop';m.dataset.id=e.id;
m.innerHTML=`<div class="pw" role="dialog" aria-label="突然發生的事情"><div class="pb"><span>● 突然發生的事情・15 秒內決定</span><em><i></i></em><b>15</b></div><div class="ph2"><div class="ic">${e.icon}</div><div><div class="mt">DAY ${String(S.day).padStart(2,'0')} · ${e.topic}</div><h2>${e.title}</h2></div></div><p class="sc">${fill(e.scene)}</p>${notes.length?`<p class="nt">${notes.join('<br>')}</p>`:''}<div class="ops">${e.options.map((o,i)=>`<button class="opt" data-a="ppick" data-i="${i}"><i>${'ABC'[i]}</i><span><b>${fill(o.label)}</b><em>${o.uses.map(u=>U[u]).filter(Boolean).join(' · ')}</em></span></button>`).join('')}</div><div class="pf" hidden><button class="tr2" data-a="pclose">繼續 →</button></div></div>`;
$('#app').append(m);const st=Date.now();clearInterval(S.iv);
S.iv=setInterval(()=>{const r=Math.max(0,15-(Date.now()-st)/1000);$('.pb i',m).style.width=r/15*100+'%';$('.pb b',m).textContent=Math.ceil(r);if(r<=0){clearInterval(S.iv);const k=e.options.findIndex(o=>o.uses.includes('delay'));ppick($$('.opt',m)[k<0?2:k],1)}},100)}
function ppick(btn,late){clearInterval(S.iv);const m=btn.closest('.pop'),ops=btn.parentNode;if(ops.classList.contains('dn'))return;ops.classList.add('dn');
const e=D.s.find(q=>q.id==m.dataset.id),o=e.options[+btn.dataset.i],h0=S.health+S.happy,hp=apply(e,o,late);S.pop=2;
$$('.opt',ops).forEach(x=>x.classList.add(x==btn?'on':'off'));
ops.insertAdjacentHTML('afterend',`<div class="rs"><small>RESULT</small>${late?'<p class="hp2 late">時間到——牠等不及了，你還沒做出決定。</p>':''}<p>${fill(o.result)}</p>${hp?`<p class="hp2">${o.helper}。</p>`:''}</div>`);
$('.pf',m).hidden=false;$('.pb',m).classList.add('end');hud();burstDog(S.health+S.happy<h0);rsave('play')}
function pclose(){clearInterval(S.iv);const m=$('.pop');if(m)m.remove();S.pop=0;S.ps=null;hud();sched()}
function sched(){clearInterval(S.rv);const l=$('.leaf:not(.tear)');if(!l||l.dataset.k!='t')return;l._p=l._p||0;let last=Date.now();
S.rv=setInterval(()=>{const n=Date.now();if(S.sp&&!S.hold)l._p+=(n-last)*S.sp;last=n;const z=$('.pz',l);if(z)z.textContent=S.sp?'':'已暫停・按 1× 繼續';if(l._p>=(+l.dataset.du||3600)){clearInterval(S.rv);tear(l)}},80)}
/* v116 進入高齡期前：先用年齡和身體變化，讓孩子知道狗狗正在慢慢變老（開著時暫停自動翻頁） */ function tear(btn){$$('.knm').forEach(x=>x.remove());const lf=btn.closest('.leaf');if(!lf||lf.classList.contains('tear')||S.pi>=SEQ.length-1)return;$$('.ktip').forEach(x=>{x.classList.add('out');setTimeout(()=>x.remove(),400)});$$('.bub').forEach(x=>x.remove());clearTimeout(S.at);clearInterval(S.rv);S.pi++;if(SEQ[S.pi].t=='f')setTimeout(()=>farewell(),RM?0:120);const pd=SEQ[S.pi].d;if(pd!=S.day)S.time=cl(S.time+10);S.day=pd;const nx=leaf(S.pi),d=.95/(S.sp||1);
lf.style.animationDuration=d+'s';lf.classList.add('tear');$('.cal').append(nx);setTimeout(()=>lf.remove(),RM?320:d*1000+40);hud();nar(S.day);sched();window.ptDay&&ptDay(S.day);window.achDay&&achDay(S.day);rsave(SEQ[S.pi].t=='f'?'end':'play');
if(matchMedia('(max-width:900px)').matches)scrollTo({top:0,behavior:'smooth'})}
function go(fn,x,y){if(RM||S.tr){fn();return}S.tr=1;const c=$('.cover');if(c)c.classList.add('go');root.style.setProperty('--x',x+'px');root.style.setProperty('--y',y+'px');burst(x,y);
const mk=k=>{const d=document.createElement('div');d.className='tov '+k;document.body.append(d);return d},o=mk('o'),b=mk('b');b.innerHTML='<i>ASSESSMENT</i><strong>01</strong>';
requestAnimationFrame(()=>{o.classList.add('in');b.classList.add('in')});
setTimeout(()=>{fn();o.classList.add('out');b.classList.add('out');setTimeout(()=>{o.remove();b.remove();S.tr=0},900)},780)}
{let dx=0,sx=0,sl=0,rail=null,mv=0;app.addEventListener('pointerdown',e=>{rail=e.pointerType=='mouse'&&e.button==0?e.target.closest('.kg'):null;if(rail){sx=e.clientX;sl=rail.scrollLeft;mv=0}});addEventListener('pointermove',e=>{if(!rail)return;dx=e.clientX-sx;if(Math.abs(dx)>6){mv=1;rail.classList.add('dg')}if(mv)rail.scrollLeft=sl-dx});addEventListener('pointerup',()=>{if(rail){rail.classList.remove('dg');const r=rail;rail=null;if(mv)setTimeout(()=>{mv=0},0)}});app.addEventListener('click',e=>{if(mv){e.stopPropagation();e.preventDefault();mv=0}},true)}
app.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,s=ST[S.step];
if(a=='start'){const r=b.getBoundingClientRect();intro(r.left+r.width/2,r.top+r.height/2)}
else if(a=='brd'){S.b=b.dataset.v;$$('.cd,.o').forEach(x=>x.classList.toggle('on',x==b));showDog()}
else if(a=='val'){S.pf[s.k]=isNaN(b.dataset.v)?b.dataset.v:+b.dataset.v;$$('.cd,.o').forEach(x=>x.classList.toggle('on',x==b));const r=b.getBoundingClientRect();burst(r.right-30,r.top+r.height/2);const qd=$('#qzd');if(qd)qd.classList.add('bounce');setTimeout(()=>{if(S.step==4)match();else{S.step++;setup()}},RM?300:720)}
else if(a=='ex'){const v=b.dataset.v,i=S.ex.indexOf(v);if(i>-1)S.ex.splice(i,1);else if(S.ex.length<3)S.ex.push(v);b.classList.toggle('on',S.ex.includes(v));$('.go').disabled=S.ex.length!=3}
else if(a=='go'){if(s.k=='name'){setName($('#nm').value);return play()}if(s.multi)return match();S.step++;setup()}
else if(a=='kflip')kflip(b.closest('.kc'),0)
else if(a=='kpick')kpick(b)
else if(a=='mdog'){S.b=b.dataset.v;rsave('match');$$('.mtl').forEach(x=>x.classList.toggle('on',x==b));mtop();$$('.kc').forEach(x=>{const on=x.dataset.v==S.b;x.classList.toggle('on',on);const s=$('.kst',x);if(s)s.textContent=kstT(on)});const r=$('.mdg').getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2)}
else if(a=='mgo'){window.famStep?famStep(nameModal):nameModal()}else if(a=='nmx'){const m=$('.nmd');if(m)m.remove()}else if(a=='nmchip'||a=='nmdice'){const i=$('#nm2');let v=b.dataset.v;if(a=='nmdice'){const L=NMS.filter(x=>x!=i.value.trim());v=L[Math.random()*L.length|0];b.classList.remove('spin');void b.offsetWidth;b.classList.add('spin')}i.value=v;i.dispatchEvent(new Event('input'));const t=$('.ntag');if(t){t.classList.remove('kpop');void t.offsetWidth;t.classList.add('kpop')}i.focus()}else if(a=='nmgo'){setName($('#nm2').value);play()}else if(a=='mback'){S.step=4;setup()}
else if(a=='back'){if(S.step==5)match(1);else if(S.step==0)cover();else{S.step--;setup()}}
else if(a=='home'){stopAll();cover()}else if(a=='nav'){stopAll();const i=+b.dataset.i,P=S.pf,ks=['home','athome','members','outing','budget'],u=ks.findIndex(k=>!P[k]);if(i==0){S.step=0;setup()}else if(u<0)match();else{S.step=u;setup()}}
else if(a=='ppick')ppick(b);else if(a=='pclose')pclose();else if(a=='pick')pick(b);else if(a=='tear')tear(b);
else if(a=='spd'){S.sp=+b.dataset.v;root.style.setProperty('--t',1/(S.sp||1));$$('#spd button').forEach(x=>x.classList.toggle('on',+x.dataset.v==S.sp));sched()}
else if(a=='swap'){clearInterval(S.iv);clearTimeout(S.at);clearTimeout(S.pt);S.pop=0;S.pend=0;S.step=0;setup()}else if(a=='memo'){memo()}else if(a=='again'){rclear();clearInterval(S.iv);clearTimeout(S.at);clearTimeout(S.pt);S.pop=0;S.pend=0;S.pf={};S.ex=[];S.name='';cover()}});
app.addEventListener('keydown',ev=>{if((ev.key=='Enter'||ev.key==' ')&&ev.target.matches('[role=button]')){ev.preventDefault();ev.target.click()}});
/* ===== 回憶錄 ===== */
const QZ=[
['狗狗的 1 歲，相當於人類幾歲？（以中型犬為例）',['大約 1 歲，跟人一樣','大約 15 歲，已經是青少年','大約 30 歲，已經成年很久'],1,'狗的時間走得比人快：中型犬 1 歲約等於人類 15 歲，2 歲約 24 歲，之後每年約再加 4–5 歲。所以牠的健康檢查和照顧，不能用人的時間來算。'],
['下列哪一種食物，不能隨便餵給狗？',['煮熟、無調味的雞胸肉','巧克力、葡萄、洋蔥','少量的白開水'],1,'巧克力、葡萄／葡萄乾、洋蔥、大蒜、木糖醇都可能讓狗中毒。不小心吃到，要馬上請大人聯絡獸醫。'],
['狗狗把身體壓低、前腳伸直、屁股翹高、尾巴搖不停，牠想說什麼？',['我要攻擊你','來玩吧！','我很不舒服'],1,'這是「玩耍鞠躬」，是狗狗邀請你或同伴一起玩的訊號。要判斷情緒，要同時看耳朵、尾巴和全身姿勢，不能只看尾巴有沒有搖。'],
['養一隻中型犬一輩子，大約要花多少錢？（模擬算算看）',['幾萬元就夠了','大約幾十萬元，包含食物、看醫生、用品和美容','只要買狗的錢，之後幾乎不用花'],1,'食物、打預防針、驅蟲、健康檢查、看病、美容和用品加起來，一輩子常常要幾十萬元以上。牠老了以後看醫生，常常是花最多錢的時候。'],
['「狗狗搖尾巴，就代表牠很開心」這句話是真的還是迷思？',['是真的，搖尾巴一定是開心','是迷思，搖尾巴只代表牠現在心情很激動','是真的，但只有小型犬適用'],1,'搖尾巴代表牠心情很激動，可能是開心，也可能是緊張或在提防。要一起看尾巴的高度、搖的速度、耳朵，還有身體是不是緊繃。']];
function farewell(){window.achCheck&&achCheck('end');
if(document.querySelector('.fw')||document.querySelector('.mm'))return;
/* v116 告別頁：溫柔、簡單的文字。孩子可以選擇表達「感謝、祝福、回憶」，不用沉重的死亡描述 */
const nm=S.name,dk=A[B[S.b].k],SC=[['感謝','💛',['謝謝你陪我度過這段美好的時光。','謝謝你每天都開心地迎接我。','謝謝你成為我的家人，帶給我好多快樂。','能夠照顧你，是我很珍惜的事。']],
['祝福','🌈',['希望你每天都睡得香香的、暖暖的。','希望你永遠記得，你被好好愛著。','祝你每天都有好吃的點心和好玩的玩具。','希望你想起我的時候，也會開心地搖尾巴。']],
['回憶','📷',['我會記得我們第一次見面的那一天。','我會記得你開心地跑向我的樣子。','我會記得我們一起散步、一起玩的時光。','想你的時候，我會翻開我們的回憶錄。']]],
SAY=SC.flatMap(c=>c[2]),SIC=SC.flatMap(c=>c[2].map(()=>c[1])),
/* v131 不分類：每次從 12 句裡隨機挑 4 句（感謝、祝福、回憶混在一起） */
PICK=shuf(SAY.map((_,i)=>i)).slice(0,4),
H0=S.hist||[],GOOD=H0.filter(h=>h.o&&h.o.fx&&h.o.fx.health>=4).length,
IC={flower:'<svg viewBox="0 0 80 80"><polygon points="40,12 52,30 40,38 28,30" fill="#E58A7A"/><polygon points="40,38 52,30 62,44 48,48" fill="#F2B48B"/><polygon points="40,38 28,30 18,44 32,48" fill="#D9604F"/><polygon points="40,38 48,48 40,58 32,48" fill="#F4C46D"/><polygon points="39,58 41,58 42,72 38,72" fill="#7C9A68"/><polygon points="42,66 56,58 52,70" fill="#9FB87C"/></svg>',
bone:'<svg viewBox="0 0 80 80"><g transform="translate(0 22.9) scale(0.1786)"><path fill="#ebdec9" stroke="#ebdec9" stroke-width="1.2" stroke-linejoin="round" fill-rule="evenodd" d="M282.0 143.0L302.0 168.0L354.3 158.3L384.6 137.6L386.9 88.9L412.2 62.2L420.0 34.0L401.9 15.1L353.2 14.2L299.5 53.5L145.2 53.8L111.5 2.5L70.2 0.2L37.2 34.2L43.9 69.5L3.0 113.0L6.0 121.0L59.8 139.2L81.0 136.0L102.0 118.0L134.4 79.4L236.9 81.1L292.5 95.5L295.4 114.4Z"/><path fill="#c9ad8b" stroke="#c9ad8b" stroke-width="1.2" stroke-linejoin="round" fill-rule="evenodd" d="M86.0 178.0L107.4 174.4L143.4 142.4L178.0 136.0L147.3 121.7L102.0 118.0L81.0 136.0ZM420.0 34.0L412.2 62.2L386.9 88.9L384.6 137.6L354.3 158.3L302.0 168.0L322.4 191.6L387.9 191.9L427.9 157.9L425.1 118.1L445.7 76.5Z"/><path fill="#e0ceb1" stroke="#e0ceb1" stroke-width="1.2" stroke-linejoin="round" fill-rule="evenodd" d="M178.0 136.0L282.0 143.0L295.4 114.4L292.5 95.5L236.9 81.1L134.4 79.4L102.0 118.0L147.3 121.7Z"/><path fill="#d2bb98" stroke="#d2bb98" stroke-width="1.2" stroke-linejoin="round" fill-rule="evenodd" d="M6.0 121.0L34.7 173.3L86.0 178.0L81.0 136.0L59.8 139.2Z"/></g></svg>',
blanket:'<svg viewBox="0 0 80 80"><polygon points="12,28 68,22 70,58 10,62" fill="#5F7685"/><polygon points="12,28 40,25 38,60 10,62" fill="#7E96A4"/><polygon points="40,25 68,22 70,58 38,60" fill="#4B6070"/><polygon points="10,62 70,58 72,66 8,70" fill="#F09A55"/></svg>'},
GF=[['bed','溫暖的睡窩','讓牠每天都睡得暖暖的','你替牠鋪好溫暖的睡窩，願牠每晚都睡得香甜。'],['bone','最愛的零食','讓牠吃到最喜歡的味道','你為牠準備了最愛的零食，牠開心地搖搖尾巴。'],['toy','好玩的玩具','讓牠每天都玩得開心','你送牠最愛的玩具，願牠每天都玩得開心。']],
st={w:null,g:null},f=document.createElement('div');f.className='fw';f.tabIndex=-1;
const stars=Array.from({length:70},()=>`<i style="left:${(Math.random()*100).toFixed(1)}%;top:${(Math.random()*72).toFixed(1)}%;--z:${(1+Math.random()*2.2).toFixed(1)}px;--d:${(2+Math.random()*4).toFixed(1)}s;--l:-${(Math.random()*5).toFixed(1)}s"></i>`).join('');
const sk=(a,b)=>{f.classList.add('x');setTimeout(()=>{f.classList.remove('x');b()},380)};
/* 標題頁：搭配孩子這 30 天的照顧紀錄，讓結尾和前面連在一起 */
const st1=()=>`<div class="fwb"><small>DAY 30 · ${AGE[29]} 歲的${nm}</small><div class="fwd"><img src="${dk}" alt=""></div><h2>謝謝你，<br>陪我走過這段時光。</h2><p>${nm}老了，常常安靜地休息。<br>今天，牠靠在你身邊，好像在說：「謝謝你一直照顧我。」</p><ul class="fwrec"><li><b>30</b><small>一起度過的天數</small></li><li><b>${GOOD}</b><small>很棒的照顧選擇</small></li><li><b>${Math.round(S.trust)}</b><small>${nm}對你的信任感</small></li></ul><button class="tr2" data-f="1">跟${nm}說說心裡話 →</button></div>`,
sayG=()=>PICK.map((gi,k)=>`<button class="fwa${st.w===gi?' on':''}" data-f="w" data-i="${gi}" style="--i:${k}"><i>${SIC[gi]}</i><b>${SAY[gi]}</b></button>`).join(''),
st2=()=>`<div class="fwk"><div class="fwkt"><span class="fwke">THANK YOU · 說聲謝謝</span><span class="fwkp"><i class="now"></i><i></i></span></div>
<div class="fwkn"><b>1</b><span>/ 2</span></div><h2>想對${nm}說什麼？</h2><p class="fwks">點一句想對牠說的話，也可以自己寫。</p>
<div class="fwka kid" id="fwsay">${sayG()}</div>
<label class="fwi" data-f="own"><span class="fwil"><i>✏️</i>我想自己寫</span><input id="fwin" maxlength="40" placeholder="例如：謝謝你一直陪著我" autocomplete="off"></label>
<div class="fwkf"><button class="tr2" data-f="2" disabled>先選一句話吧</button></div></div>`,
st3=()=>`<div class="fwk"><div class="fwkt"><span class="fwke">THANK YOU · 說聲謝謝</span><span class="fwkp"><i class="done"></i><i class="now"></i></span></div>
<div class="fwkn"><b>2</b><span>/ 2</span></div><h2>送${nm}一份禮物</h2><p class="fwks">挑一份禮物，謝謝牠陪你走過這段時光。</p>
<div class="fwga">${GF.map((g,i)=>`<button class="fwg${st.g===i?' on':''}" data-f="g" data-i="${i}" style="--i:${i}"><span class="gi im"><img src="${A['gf_'+g[0]]}" alt=""></span><b>${g[1]}</b><em>${g[2]}</em></button>`).join('')}</div>
<div class="fwkf"><button class="tr2" data-f="3" disabled>先挑一份禮物吧</button></div></div>`,
st4=()=>`<div class="fwn"><div class="stars">${stars}</div><div class="fwb"><div class="moon"><img src="${dk}" alt=""></div><h2>${nm}會一直記得你</h2><p>你說：「${st.w<0?st.own.replace(/[<>&]/g,''):SAY[st.w]}」<br>${GF[st.g][3]}<br>狗狗的一生比我們短，<br>但你們一起的回憶，會像星星一樣一直亮著。</p><button class="tr2" data-f="4">翻開陪伴回憶錄 →</button></div></div>`;
const put=h=>{f.innerHTML=h;f.classList.toggle('night',!!f.querySelector('.fwn'));f.scrollTop=0};
put(st1());document.body.append(f);document.body.style.overflow='hidden';f.focus();
/* 卡片預覽：點的那句話或自己寫的話，會出現在卡片上 */
const cardSet=t=>{const p=$('#fwcp',f);if(!p)return;p.textContent=t||'（點下面的話，放進卡片裡）';p.classList.toggle('ph',!t);if(t){p.classList.remove('kpop');void p.offsetWidth;p.classList.add('kpop')}};
f.addEventListener('input',e=>{if(e.target.id!='fwin')return;const v=e.target.value.trim(),lb=e.target.closest('.fwi'),nb=$('[data-f="2"]',f);st.own=v;lb.classList.toggle('on',!!v);if(v){st.w=-1;$$('[data-f=w]',f).forEach(b=>b.classList.remove('on'));nb.disabled=false;nb.textContent='下一步 →';const p=$('#fwcp',f);if(p){p.textContent=v;p.classList.remove('ph')}}else{const any=$('[data-f=w].on',f);nb.disabled=!any;if(!any){nb.textContent='先選一句話吧';cardSet('')}}});
f.addEventListener('keydown',e=>{e.stopPropagation()});
f.addEventListener('click',e=>{const t=e.target.closest('[data-f]');if(!t||t.disabled)return;const a=t.dataset.f;
if(a=='own'){return}
if(a=='w'||a=='g'){const k=a=='w'?'w':'g';st[k]=+t.dataset.i;if(a=='w'){st.own='';const oi=$('#fwin',f);if(oi)oi.value='';$('.fwi',f).classList.remove('on');cardSet(SAY[st.w])}$$('[data-f='+a+']',f).forEach(b=>b.classList.toggle('on',b==t));const nb=$('[data-f="'+(a=='w'?2:3)+'"]',f);nb.disabled=false;nb.textContent=a=='w'?'下一步 →':'送出這份禮物 →'}
else if(a=='1')sk(0,()=>put(st2()));else if(a=='2')sk(0,()=>put(st3()));else if(a=='3')sk(0,()=>{S.fwMsg=st.w<0?st.own:SAY[st.w];put(st4());if(typeof burst=='function')burst(innerWidth/2,innerHeight*.25)});
else if(a=='4'){f.remove();document.body.style.overflow='';memo()}});
}
/* ===== v128 最後評估＋未來飼養計畫（放在最後一關「成為飼主的必修課」，帶走紀錄之前） =====
   準備程度＝開始前的五題評估、30 天的照顧選擇、必修課，三項平均（v131 拿掉親子任務）；只是幫孩子看清楚還要準備什麼，不判定能不能養狗。
   準備清單：配對時沒準備好的地方（TALK）＋每個家庭都要做的事（PLAN），打勾紀錄存在這台裝置（localStorage 'mpsPlan'）。 */
const TALK=[['sp','家裡哪裡可以讓牠休息、轉身？要先整理出一個地方嗎？'],['ex','每天誰可以帶牠出去散步、運動？'],['co','大家都不在家的時候，誰可以回來陪牠？如果要很久不在家，可以請親友輪流來看牠，或請大人找可以信任的寵物保母。'],['cr','餵飯、清便便、梳毛這些事，家裡誰可以一起分擔？'],['bu','每個月的飼料、用品和看醫生的錢，要怎麼準備？']];
const PLAN=[['p1','全家一起決定：真的要養狗嗎？哪一位大人是主要負責的人？'],['p2','排好每天的照顧分工：餵飯、換水、散步、清便便'],['p3','請大人算一算每個月的花費，再準備一筆看醫生的備用金'],['p4','找好家附近的動物醫院，記下夜間急診的電話'],['p5','在家準備一個安全、安靜的休息角落'],['p6','先去認識真正的狗狗：收容所，或朋友家的狗'],['p7','一起訂好家裡的狗狗規則：能不能上沙發、在哪裡吃飯'],['p8','請家長看過這份計畫，一起拍照留下來']];
const pload=()=>{try{return JSON.parse(localStorage.getItem('mpsPlan')||'{}')||{}}catch(e){return {}}};
function planHTML(){const H=S.hist||[],good=H.filter(h=>h.o.fx.health>=4).length,tot=H.length,cp=tot?Math.round(good/tot*100):0,r=ready(),f=fit(S.b),
ls=[0,1,2,3,4,5].filter(c=>{try{return !!qstat(c).g}catch(e){return (((S.qz||{})[c]||{}).n||0)>=5}}).length,
lp=Math.round(ls/6*100),
rows=[['🏠','生活條件',`開始前的五題評估：家裡目前具備的條件`,r.pct],['🐾','照顧的選擇',`30 天裡，${good} / ${tot} 次選到對狗狗比較好的做法`,cp],['📚','必修課學習',`必修課完成 ${ls} / 6 堂`,lp]],
all=Math.round(rows.reduce((a,x)=>a+x[3],0)/rows.length),
lv=all>=75?['準備得不錯','可以和家長一起討論更具體的計畫，也繼續學習照顧知識。']:all>=50?['準備了一半','還有幾件事要先完成，下面的清單可以一件一件來。']:['剛剛起步','沒關係！先從下面的清單開始，一件一件準備。'],
P=pload(),items=[...TALK.filter(t=>f[t[0]]<.85).map(t=>['t_'+t[0],t[1]]),...PLAN],dn=items.filter(x=>P[x[0]]).length;
return `<div class="sh2"><small>READY CHECK</small><h3>我的飼主準備程度</h3></div>
<div class="plv"><div class="plv-l"><b>${all}<small>%</small></b><span>${lv[0]}</span></div><div class="plv-r"><p>${lv[1]}</p>${rows.map(([ic,n,d,v])=>`<div class="plr"><i aria-hidden="true">${ic}</i><div><b>${n}</b><small>${d}</small><u><s style="width:${Math.max(3,v)}%"></s></u></div><em>${v}%</em></div>`).join('')}${ls<6?'<p class="pln2">上面還沒上完的必修課，完成後這裡的分數會自動更新。</p>':''}</div></div>
<p class="rwarn">📝 這不是考試，也不是決定你能不能養狗。它只是幫你看清楚：已經準備好什麼、還要準備什麼。</p>
<div class="sh2"><small>FUTURE PLAN</small><h3>和家長一起完成的準備清單</h3></div>
<p class="plh">把這一頁拿給家長看，一起討論、一起勾選。做完一件，就點一下打勾。<b class="pldn">已完成 ${dn} / ${items.length}</b></p>
${[['💬 先和家長討論這些問題',items.filter(x=>x[0].startsWith('t_'))],['🧰 如果真的要養狗，全家還要準備',items.filter(x=>!x[0].startsWith('t_'))]].map(([h,L])=>L.length?`<h4 class="plg">${h}</h4><ul class="pll">${L.map(([id,t])=>`<li><button type="button" data-pl="${id}" class="${P[id]?'on':''}" aria-pressed="${!!P[id]}"><i aria-hidden="true">${P[id]?'✓':''}</i><span>${t}</span></button></li>`).join('')}</ul>`:'').join('')}`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pl]');if(!b)return;const P=pload(),id=b.dataset.pl;if(P[id])delete P[id];else P[id]=1;try{localStorage.setItem('mpsPlan',JSON.stringify(P))}catch(x){}
const on=!!P[id];b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);$('i',b).textContent=on?'✓':'';const w=b.closest('.plw'),c=w&&$('.pldn',w);if(c)c.textContent=`已完成 ${$$('.pll button.on',w).length} / ${$$('.pll button',w).length}`});
function memo(){
if(document.querySelector('.mm'))return;
const H=S.hist||[],gr=h=>h.o.fx.health>=4?2:h.o.fx.health<0?0:1,
pool=H.map((h,i)=>i).sort(()=>Math.random()-.5).slice(0,10).sort((a,b)=>a-b).map(i=>H[i]),
dk=B[S.b].k,sc=h=>SCN[h.e.id]||'home',
SCI={home:A.home,park:A.park,play:A.play,clinic:A.clinic,bath:A.bath,dine:A.dine,train:A.train,iplay:A.iplay,entry:A.entry,htrain:A.htrain,walk:A.walk,hgroom:A.hgroom,salon:A.salon},
n=pool.length,
bub=h=>{const r=fill(h.o.result||'').split(/[，。]/)[0];return r.length>14?r.slice(0,14)+'…':r},
agef=h=>(AGE[Math.min(h.d,30)-1]||'不到 1')+' 歲・'+SH[sg(h.d)],
img=(h,s)=>SCI[s]?`<div class="phi" style="${shotBg(h.e.id,s,SCI[s])}"></div>`:`<div class="phi">${HOME}</div>`,
pol=(h,i,big)=>{const g=gr(h),s=sc(h),dc=['#C2473B','#D9A03B','#3E8E63'][g];return `<div class="pl${big?' big':''}" ${big?'':`data-i="${i}" role="button" tabindex="0" aria-label="放大查看 DAY ${h.d}"`}><div class="ph" data-s="${s}">${img(h,s)}${(np=>`<img src="${A[np]}" style="width:auto;height:${nph(np,58)}" alt="">`)(npose({t:'q',id:h.e.id},s))}<span class="bb">${bub(h)}</span></div><div class="pc"><div class="pr"><b>DAY ${String(h.d).padStart(2,'0')}</b><em>${agef(h)}</em></div><span class="pt">${h.e.title}</span><span class="po"><i style="background:${dc}"></i>${fill(h.o.label)}</span></div></div>`},
cardW=h=>0,
cats=Object.keys(AB).map(k=>({k,rows:H.filter(h=>(h.e.options.find(o=>o.ability)||{}).ability==k)})).filter(c=>c.rows.length),
good=H.filter(h=>gr(h)==2).length,tot=H.length||1,
mk=['✗','△','✓'],mc=['bad','mid','ok'],
vd=good/tot>=.7?`30 天裡有 ${good} 次選到對狗狗比較好的做法，你很用心！`:good/tot>=.4?`30 天裡有 ${good} 次選到對狗狗比較好的做法。其他幾天可以再想一想，這很正常。`:`30 天裡有 ${good} 次選到對狗狗比較好的做法。沒關係！每一次選擇都是學習，看看下面可以怎麼做得更好。`,
m=document.createElement('div');m.className='mm';
m.innerHTML=nav(3)+`<button class="mx" data-m="x" aria-label="返回">← 返回</button>
<section class="m1"><div class="m1h"><div><small>MEMORIES · ${S.name} 的回憶錄</small><h2>${S.name} 的回憶</h2><p>${B[S.b].n0||S.b}・${AGE[29]} 歲・${pool.length} 張照片・點照片放大，按住左右拖曳或用箭頭移動。</p></div><div class="mctl"><button class="mbtn" data-m="prev" aria-label="往前">←</button><button class="mbtn" data-m="next" aria-label="往後">→</button></div></div>
<div class="rpw" id="rpw"><div class="rp"><div class="pi"><img src="${A[dk]}" alt=""><b>${S.name}</b><small>${S.b}</small><span><i class="nb">DAY 01 來到家裡・</i><i class="nb">一起生活 30 天</i><br><i class="nb">累計花費 NT$ ${Math.round(S.spent).toLocaleString()}</i></span></div>${pool.map((h,i)=>pol(h,i)).join('')}</div></div>
<button class="tr2 mdn" data-m="dn">看看我照顧得怎麼樣 →</button></section>
<section class="m2" id="m2">${(()=>{
const pct=Math.round(good/tot*100),C=2*Math.PI*52,
hd=pct>=70?'你已經懂得很多照顧方法':pct>=40?'你學會了一些照顧方法':'你剛開始認識怎麼照顧狗狗',
/* 小朋友版：「做得好的地方」「可以再練習」都對應到真的經歷過的那一天 */
dd2=d=>String(d).padStart(2,'0'),gL=H.filter(h=>gr(h)==2).slice(-3),nL=H.filter(h=>gr(h)<2).sort((x,y)=>gr(x)-gr(y)).slice(0,3),
/* v93：做得好／可以再練習改成「那一天的場景圖＋狗狗＋DAY」的圖片卡片 */
rkc=(h,t)=>{const s=sc(h),np=npose({t:'q',id:h.e.id},s);return `<figure class="rkc"><div class="rki" style="${shotBg(h.e.id,s,SCI[s])}"><img src="${A[np]}" style="height:${nph(np,64)}" alt=""><em>DAY ${dd2(h.d)}</em></div><figcaption><b>${h.e.title}</b><span>${t}</span></figcaption></figure>`},
gn=`<div class="rkid rkp2"><div class="rk ok"><h4>🌟 你做得好的地方</h4>${gL.length?`<div class="rkg">${gL.map(h=>rkc(h,`你選了「${fill(h.o.label)}」`)).join('')}</div>`:'<p>這次還沒有選到最好的做法，下次一定可以！</p>'}</div><div class="rk up"><h4>💪 可以再練習的地方</h4>${nL.length?`<div class="rkg">${nL.map(h=>{const b0=h.e.options.find(o=>o.ability)||h.e.options[0];return rkc(h,`下次可以「${fill(b0.label)}」`)}).join('')}</div>`:'<p>每一天你都選了很好的做法，太厲害了！</p>'}</div></div><p class="rwarn">🏠 這只是一次模擬，不是考試。健康、心情的數字也只是模擬，真正的照顧要看狗狗每天的樣子。花費只算了看醫生和美容，飼料、用品都還沒算進去喔！真的要養狗，一定要先和家人好好討論、一起學習，也要全家一起負責喔！</p>`,
bst=h=>h.e.options.find(o=>o.ability),
stg=SH.map((nm,k)=>{const rows=H.filter(h=>sg(h.d)==k),g=rows.filter(h=>gr(h)==2).length,wr=rows.filter(h=>gr(h)<2).sort((x,y)=>gr(x)-gr(y))[0],bt=rows.find(h=>gr(h)==2),hl=wr||bt||rows[0];return{nm,rows,g,wr,hl}}).filter(x=>x.rows.length),
cs=cats.map(c=>({k:c.k,n:c.rows.length,g:c.rows.filter(h=>gr(h)==2).length,r:c.rows})),
low=cs.slice().sort((x,y)=>x.g/x.n-y.g/y.n)[0],lw=low&&low.g<low.n?low.r.filter(h=>gr(h)<2).sort((x,y)=>gr(x)-gr(y))[0]:null,
GR=[{t:'活動與運動需求型',e:'ACTIVE',d:['哈士奇','黃金獵犬'],ab:['C'],w:'通常需要比較多散步、跑跳和動腦的時間。',y:'你的生活作息和選擇，和這類狗狗的需要比較接近。'},{t:'行為訓練與生活規律型',e:'TRAINING',d:['柴犬','柯基犬'],ab:['E','D'],w:'很多都聰明有主見，要有耐心地教，作息也要固定。',y:'你的生活作息和選擇，和這類狗狗的需要比較接近。'},{t:'毛髮與日常清潔型',e:'GROOMING',d:['貴賓犬','馬爾濟斯'],ab:['B'],w:'需要常常梳毛、定期美容，日常清潔不能少。',y:'你的生活作息和選擇，和這類狗狗的需要比較接近。'},{t:'個別觀察與日常照護型',e:'OBSERVE',d:['博美犬','米克斯'],ab:['F','A'],w:'每隻狀況不同，要多觀察吃喝和身體的小變化。',y:'你的生活作息和選擇，和這類狗狗的需要比較接近。'}].map(g=>{const rs=g.ab.map(k=>cs.find(c=>c.k==k)).filter(Boolean),n=rs.reduce((a,c)=>a+c.n,0),st=n?rs.reduce((a,c)=>a+c.g,0)/n:.5,af=g.d.reduce((a,d)=>a+fit(d).pct,0)/2;return {...g,st,af,sc:Math.round(.6*af+.4*(50+st*50))}}).sort((x,y)=>y.sc-x.sc),
_cd=(S.cd={gi:['ACTIVE','TRAINING','GROOMING','OBSERVE'].indexOf(GR[0].e),rb:GR[0].d.slice().sort((a,b)=>fit(b).pct-fit(a).pct)[0],r:'ABCDEF'.split('').map(k=>{const c=cs.find(x=>x.k==k);return c?Math.round(c.g/c.n*100):-1})}),
rec=GR[0],
bar=(l,v)=>`<div class="mbr"><span>${l}</span><i><s style="width:${Math.max(4,Math.min(100,v))}%"></s></i><b>${Math.round(v)}</b></div>`;
return `<nav class="ltb rtb" role="tablist"><button class="on" data-r="0"><b>01</b>總覽</button><button data-r="1"><b>02</b>四季與面向</button><button data-r="2"><b>03</b>認識更多狗狗</button></nav><div class="rpn on" data-p="0"><div class="eh"><div class="eh-l"><small>📋 我的照顧準備報告</small><h2>${S.name}<br>的一生。</h2><p>${S.b}・${AGE[29]} 歲・陪你走過 30 天。</p></div><div class="eh-r" style="background-image:url(${SCI.park})"><img src="${A[dk]}" alt=""></div></div>
<div class="ens"><div><b>${AGE[29]}</b><small>歲・一生</small></div><div><b>${Math.round(S.spent).toLocaleString()}</b><small>累計花費 NT$（模擬）</small></div><div><b>${Math.round(S.trust)}</b><small>信任感</small></div><div><b>${good}<em> / ${tot}</em></b><small>用心的選擇</small></div></div><div class="evd"><div class="rg3"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="none" stroke="rgba(30,52,64,.14)" stroke-width="10"/><circle cx="60" cy="60" r="52" fill="none" stroke="#F09A55" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(C*pct/100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)"/></svg><b>${pct}<small>%</small></b></div><div><h3>${hd}。</h3><p>${vd}</p><div class="evb">${bar('健康',S.health)}${bar('心情',S.happy)}</div></div></div>${gn}${lr5HTML()}<button class="tr2 rnx" data-r="1">看牠的四個季節 →</button></div>
<div class="rpn" data-p="1"><div class="rbn" style="background-image:url(${SCI.park})"><img src="${A[dk]}" alt=""><div><small>A LIFE IN FOUR SEASONS</small><b>四季與六個面向</b></div></div><div class="sh2"><small>A LIFE IN FOUR SEASONS</small><h3>牠的一生，四個季節</h3></div>
<div class="ssn">${stg.map((x,k)=>{const h=x.hl,sc0=sc(h),tx=x.wr?`「${h.e.title}」：${(bst(h)?'比較好的做法是「'+fill(bst(h).label)+'」':'再想一想')}`:`「${h.e.title}」：${fill(h.o.label)}，這個決定很好`;return `<figure class="sea"><div class="sph" style="${shotBg(h.e.id,sc0,SCI[sc0],1.45)}"><img src="${A[npose({t:'q',id:h.e.id},sc0)]||A[dk]}" alt=""><em>${String(k+1).padStart(2,'0')}</em></div><figcaption><b>${x.nm}</b><span class="sdt">${Array.from({length:x.rows.length},(_,i)=>`<i class="${i<x.g?'on':''}"></i>`).join('')}</span><small>${x.g} / ${x.rows.length} 次理想做法</small><p>${tx}</p></figcaption></figure>`}).join('')}</div>
<div class="sh2"><small>CARE BALANCE</small><h3>六個照顧面向</h3></div>
${(cs=>{const N=cs.length,cx=190,cy=165,R=100,pt=(i,r)=>{const t=-Math.PI/2+i*2*Math.PI/N;return [cx+r*Math.cos(t),cy+r*Math.sin(t)]},val=cs.map(c=>c.n?c.g/c.n:0),poly=r=>cs.map((_,i)=>pt(i,r).map(n=>n.toFixed(1)).join(',')).join(' '),vp=val.map((v,i)=>pt(i,R*Math.max(.04,v)));return `<div class="rdr"><svg viewBox="0 0 380 340" role="img" aria-label="六個照顧面向雷達圖">${[.25,.5,.75,1].map(k=>`<polygon points="${poly(R*k)}" fill="${k==1?'rgba(255,255,255,.55)':'none'}" stroke="rgba(30,52,64,.18)" stroke-width="1"/>`).join('')}${cs.map((_,i)=>`<line x1="${cx}" y1="${cy}" x2="${pt(i,R)[0].toFixed(1)}" y2="${pt(i,R)[1].toFixed(1)}" stroke="rgba(30,52,64,.15)"/>`).join('')}<polygon points="${vp.map(p=>p.map(n=>n.toFixed(1)).join(',')).join(' ')}" fill="rgba(240,154,85,.38)" stroke="#E0701E" stroke-width="2.5" stroke-linejoin="round"/>${vp.map(p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5" fill="#E0701E" stroke="#fff" stroke-width="2"/>`).join('')}${cs.map((c,i)=>{const [x,y]=pt(i,R+30),an=Math.abs(x-cx)<8?'middle':x>cx?'start':'end',dx=an=='start'?-14:an=='end'?14:0;return `<text x="${(x+dx).toFixed(1)}" y="${(y-2).toFixed(1)}" text-anchor="${an}" class="rl1">${AB[c.k]}</text><text x="${(x+dx).toFixed(1)}" y="${(y+14).toFixed(1)}" text-anchor="${an}" class="rl2">${Math.round(val[i]*100)}%</text>`}).join('')}</svg><p class="rln">越靠外圈，代表那方面你做了越多好選擇。</p></div>`})('ABCDEF'.split('').map(k=>cs.find(c=>c.k==k)||{k,n:0,g:0}))}<button class="tr2 rnx" data-r="2">認識更多狗狗 →</button></div>
<div class="rpn" data-p="2"><div class="rbn" style="background-image:url(${SCI.clinic})"><img src="${A[dk]}" alt=""><div><small>YOUR MATCH</small><b>可以先認識的狗狗</b></div></div><div class="sh2"><small>YOUR MATCH</small><h3>綜合你的選擇，可以先認識這兩種</h3></div>
<div class="rcm"><div class="rch"><small>${rec.e}</small><h4>${rec.t}</h4><p>${rec.y}牠們${rec.w}不過每隻狗狗都不一樣，真的要養，還是要全家一起認識、一起決定。</p></div><div class="rcd">${rec.d.map(n=>`<figure class="rcc"><div class="rci"><img src="${A['ic_'+B[n].k]}" alt="${n}"></div><figcaption><b>${n}</b><span class="rcp">${fit(n).pct}<small>% 合拍</small></span><small>${B[n].tag}</small></figcaption></figure>`).join('')}</div><div class="rco">${GR.slice(1).map(g=>`<span><b>${g.t}</b>${g.d.join('、')}</span>`).join('')}</div></div>
${lw?`<div class="nxt"><small>下次可以這樣</small><p>「${AB[low.k]}」還可以多學一點。像「${lw.e.title}」那天，你選了「${fill(lw.o.label)}」；${bst(lw)?'更好的做法是「'+fill(bst(lw).label)+'」。':'值得再想想。'}</p></div>`:`<div class="nxt"><small>做得很好</small><p>六個方面你都照顧到了！真的養狗會更累，但也更值得。</p></div>`}
<small class="mlg">每個圓點是一次選擇，亮起的是理想做法。</small><div class="btns"><button class="tr2 ol" data-m="bk1">← 回到回憶錄</button><button class="tr2" data-m="l3">下一關：成為飼主的必修課 →</button></div></div>`})()}</section>
<section class="m3" id="m3"><div class="rbn" style="background-image:url(${SCI.dine})"><img src="${A[dk]}" alt=""><div><small>CHAPTER 03 · BEFORE YOU ADOPT</small><b>成為飼主的必修課</b></div></div><div class="lh3"><small>BEFORE YOU ADOPT · 養狗須知</small><h2>成為飼主的<br>必修課</h2><p>每一堂都能動手玩。答錯沒關係，牠不會知道，但你會記得。</p></div>
<nav class="ltb" id="ltb" role="tablist"><button class="on" data-l="0"><b>01</b>牠幾歲？</button><button data-l="1"><b>02</b>能不能吃</button><button data-l="2"><b>03</b>身體語言</button><button data-l="3"><b>04</b>一生花費</button><button data-l="4"><b>05</b>迷思翻翻卡</button></nav>
<div class="lpn" id="lpn"></div>
<div class="rpl"><div class="rbn" style="background-image:url(${SCI.home})"><img src="${A[dk]}" alt=""><div><small>FUTURE PLAN</small><b>未來飼養計畫</b></div></div><div class="plw">${planHTML()}</div></div>
<div class="rcs"><div class="rcl"><small>TAKE IT HOME · 帶走這份紀錄</small><h3>${S.name} 的陪伴紀錄，<br>帶回家收藏</h3><p>用手機掃描你的專屬 QR 碼，就能下載 ${S.name} 的成果小卡，存進相簿或傳給朋友。</p><div class="qrr"><div class="qrbox" id="qrbox"><span class="rcph">正在產生 QR 碼…</span></div><ol class="qst"><li><b>1</b>打開手機相機，對準 QR 碼</li><li><b>2</b>點開連結，看見你的小卡</li><li><b>3</b>按「下載成果小卡」收藏</li></ol></div><p class="qhint" id="qhint" role="status"></p><button class="qdl" data-qv="dl">或直接在這台裝置下載小卡（PNG）</button></div><div class="rcw" id="rcw"><span class="rcph">正在製作成果小卡…</span></div></div>
<div class="btns"><button class="tr2 ol" data-m="bk2">← 回到照顧準備報告</button><button class="tr2 ol" data-m="swap">換一種狗</button><button class="tr2" data-m="again">重新體驗 →</button></div></section>`;
document.body.append(m);document.body.style.overflow='hidden';m._h=pool;try{qrMount(m)}catch(e){console.error(e)}
const w=$('#rpw',m);let dn=0,sx=0,sl=0,mv=0,vx=0,lx=0,raf;
w.addEventListener('pointerdown',e=>{if(e.pointerType!='mouse')return;dn=1;mv=0;sx=lx=e.clientX;sl=w.scrollLeft;cancelAnimationFrame(raf);w.classList.add('gb');w.setPointerCapture(e.pointerId)});
w.addEventListener('pointermove',e=>{if(!dn)return;const d=e.clientX-sx;if(Math.abs(d)>5)mv=1;w.scrollLeft=sl-d;vx=e.clientX-lx;lx=e.clientX});
const up=()=>{if(!dn)return;dn=0;w.classList.remove('gb');(function f(){if(Math.abs(vx)<.4)return;w.scrollLeft-=vx;vx*=.94;raf=requestAnimationFrame(f)})()};
w.addEventListener('pointerup',up);w.addEventListener('pointercancel',up);
const lb=p=>{const h=pool[+p.dataset.i],g=gr(h),o=document.createElement('div');o.className='lb';o.innerHTML=`<div class="lbw">${pol(h,0,1)}<div class="lt"><small>DAY ${String(h.d).padStart(2,'0')}・${h.e.topic}</small><h3>${h.e.title}</h3><p>${fill((SC[h.e.id]&&SC[h.e.id]())||h.e.scene||'')}</p><p class="ch"><b>你選了</b>${fill(h.o.label)}</p><p class="rs">${fill(h.o.result)}</p></div><button class="lc" aria-label="關閉">✕</button></div>`;o.onclick=e=>{if(e.target==o||e.target.closest('.lc'))o.remove()};m.append(o);o.querySelector('.lc').focus()};
w.addEventListener('click',e=>{const t=document.elementFromPoint(e.clientX,e.clientY),p=t&&t.closest('.pl');if(p&&!mv)lb(p)});
w.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){const p=e.target.closest('.pl');if(p){e.preventDefault();lb(p)}}});
m.addEventListener('keydown',e=>{if(e.key=='Escape'){const l=$('.lb',m);l?l.remove():close()}});
/* 導覽列 04 回憶錄、05 模擬評估表、06 必修課：跟著目前頁面亮起；去過的可以點回去 */
const setSt=n=>{m.dataset.st=n;m._rc=Math.max(m._rc||1,n);$$('.top .dk.st',m).forEach((x,i)=>{const s=i-2,rc=s>0&&s<=m._rc;x.classList.toggle('on',s==n);x.classList.toggle('done',s<n);x.classList.toggle('locked',s>m._rc);if(rc){x.dataset.ms=s;x.setAttribute('role','button');x.tabIndex=0}})};
const close=()=>{m.remove();document.body.style.overflow=''},ans=[],zend=()=>{(m._z||[]).forEach(clearTimeout);m._z=[];m.classList.remove('zm','zi');$$('.zbt',m).forEach(x=>x.remove());const b=$('.mdn',m);b.style.visibility=''},
/* 查看模擬評估表：按鈕飛到中間 → 放大蓋滿畫面 → 虛化，露出評估表 */
zoom=()=>{if(m.classList.contains('zm'))return;const show=()=>{setSt(2);m.style.scrollBehavior='auto';m.scrollTop=0;m.classList.add('zi')};m.classList.add('zm');m._z=[];if(RM){show();m._z.push(setTimeout(zend,900));return}
const b=$('.mdn',m),r=b.getBoundingClientRect(),P=80,VW=innerWidth,VH=innerHeight,w=r.width,h=r.height,cl=(VW-w)/2,ct=(VH-h)/2,dx=cl-r.left,dy=ct-r.top,k=Math.max(1.25,Math.min(4,VW*.72/w)),T1=1400,T2=1000,
ip=(l,t,ww,hh,c)=>`inset(${t+P}px ${VW-l-ww+P}px ${VH-t-hh+P}px ${l+P}px round ${c}px)`,z=document.createElement('div'),mvE='cubic-bezier(.6,0,.2,1)',gr='cubic-bezier(.7,0,.25,1)';
z.className='zbt';z.style.inset=-P+'px';z.innerHTML=`<i></i><span style="left:${r.left+P}px;top:${r.top+P}px;width:${w}px;height:${h}px">${b.textContent}</span>`;m.append(z);b.style.visibility='hidden';
$('i',z).animate([{clipPath:ip(r.left,r.top,w,h,h/2),easing:mvE},{clipPath:ip(cl,ct,w,h,h/2),offset:.46,easing:'ease-in-out'},{clipPath:ip(cl+w*.03,ct+h*.05,w*.94,h*.9,h*.45),offset:.56,easing:gr},{clipPath:`inset(0px 0px 0px 0px round 0px)`}],{duration:T1,fill:'both'});
$('span',z).animate([{transform:'none',easing:mvE},{transform:`translate(${dx}px,${dy}px)`,offset:.46,easing:'ease-in-out'},{transform:`translate(${dx}px,${dy}px) scale(.95)`,offset:.56,easing:gr},{transform:`translate(${dx}px,${dy}px) scale(${k})`}],{duration:T1,fill:'both'});
m._z.push(setTimeout(()=>{show();z.animate([{opacity:1,filter:'blur(0px)',transform:'none'},{opacity:.85,filter:'blur(14px)',transform:'scale(1.08)',offset:.35},{opacity:0,filter:'blur(36px)',transform:'scale(1.25)'}],{duration:T2,easing:'ease-in-out',fill:'both'})},T1),setTimeout(zend,T1+T2+50))},go=(n,top)=>{zend();setSt(n);m.style.scrollBehavior='auto';const t=$('#m2',m);m.scrollTop=0;if(n==1)m._tr=0;if(n==3){labInit();plR()}},plR=()=>{const pw=$('.m3 .plw',m);if(pw)pw.innerHTML=planHTML()};setSt(1);
m.addEventListener('click',e=>{if(e.target.closest('.m3')&&!e.target.closest('.plw,[data-m]'))setTimeout(plR,80)});
m.addEventListener('keydown',e=>{const x=e.target.closest('.top [data-ms]');if(x&&(e.key=='Enter'||e.key==' ')){e.preventDefault();x.click()}});
m.addEventListener('click',e=>{const ms=e.target.closest('.top [data-ms]');if(ms){if(ms.dataset.ms!=m.dataset.st)go(+ms.dataset.ms);return}const nv=e.target.closest('.top [data-a]');if(nv){close();const x=document.createElement('button');Object.assign(x.dataset,nv.dataset);x.hidden=true;app.append(x);x.click();x.remove();return}const rt=e.target.closest('[data-r]');if(rt){const r=rt.dataset.r;$$('.m2 .rpn',m).forEach(x=>x.classList.toggle('on',x.dataset.p==r));$$('.rtb button',m).forEach(x=>x.classList.toggle('on',x.dataset.r==r));m.style.scrollBehavior='auto';m.scrollTop=0;return}const t=e.target.closest('[data-m]');if(!t)return;const a=t.dataset.m;
if(a=='prev'||a=='next'){const wd=$('.pl',m).offsetWidth+22;w.scrollBy({left:(a=='next'?1:-1)*wd*1.5,behavior:'smooth'})}else if(a=='x')close();else if(a=='dn')zoom();else if(a=='l3')go(3);else if(a=='bk1')go(1,1);else if(a=='bk2')go(2);else if(t.dataset.r!=null)0;
else if(a=='q'){const q=t.closest('.qq'),i=+q.dataset.q;if(q.dataset.d)return;q.dataset.d=1;const c=QZ[i][2];$$('button',q).forEach(b=>{b.classList.add(+b.dataset.j==c?'ok':b==t?'no':'dim')});$('.qe',q).hidden=false;ans.push(+t.dataset.j==c);if(ans.length==5){const r=ans.filter(Boolean).length;$('#qr',m).textContent=`養狗須知答對 ${r} / 5。${r==5?'你已經準備好認真考慮了。':'沒有答對也沒關係，這就是領養前要先搞清楚的功課。'}`}}
else if(a=='swap'){close();const x=document.createElement('button');x.dataset.a='swap';x.hidden=true;app.append(x);x.click();x.remove()}
else if(a=='again'){close();const x=document.createElement('button');x.dataset.a='again';x.hidden=true;app.append(x);x.click();x.remove()}});
const LP=(seed,pal,w,h,cx,cy)=>{let z=seed*9301+49297;const rn=()=>(z=(z*9301+49297)%233280)/233280,sx=w/cx,sy=h/cy,V=[];for(let j=0;j<=cy;j++){V[j]=[];for(let i=0;i<=cx;i++)V[j][i]=[i*sx+(i&&i<cx?(rn()-.5)*sx*.7:0),j*sy+(j&&j<cy?(rn()-.5)*sy*.7:0)]}
const sh=(c,f)=>'#'+[1,3,5].map(k=>Math.max(0,Math.min(255,Math.round(parseInt(c.substr(k,2),16)*f))).toString(16).padStart(2,'0')).join(''),pk=(t)=>pal[Math.min(pal.length-1,Math.max(0,Math.floor((t+(rn()-.5)*.35)*pal.length)))];let o='';
for(let j=0;j<cy;j++)for(let i=0;i<cx;i++){const a=V[j][i],b=V[j][i+1],c=V[j+1][i+1],d=V[j+1][i],t=(i/cx*.4+j/cy*.6);[[a,b,c],[a,c,d]].forEach(tr=>{o+=`<polygon points="${tr.map(q=>q.map(n=>n.toFixed(1)).join(',')).join(' ')}" fill="${sh(pk(t),.9+rn()*.2)}"/>`})}
const id='g'+seed;return `<svg class="lbgp" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .2 0 0 0 0 .14 0 0 0 0 .08 0 0 0 .55 0"/></filter>${o}<rect width="${w}" height="${h}" filter="url(#${id})" opacity=".5"/></svg>`},
P_=(pts,f)=>`<polygon points="${pts}" fill="${f}"/>`,
IC=k=>{const m={
choc:P_('14,20 66,14 68,62 16,68','#6B4430')+P_('14,20 40,17 42,66 16,68','#85563A')+P_('40,17 66,14 68,62 42,66','#4E301F')+P_('40,17 42,66 41,40','#3d2517'),
grape:P_('40,10 44,22 36,22','#7C9A68')+[[28,30],[48,30],[20,44],[40,44],[60,44],[30,58],[50,58],[40,70]].map(([x,y],i)=>P_(`${x},${y-9} ${x+9},${y-4} ${x+9},${y+5} ${x},${y+10} ${x-9},${y+5} ${x-9},${y-4}`,['#7A4F8F','#6A3F80','#8E63A3'][i%3])).join(''),
onion:P_('40,8 46,22 34,22','#B9A56A')+P_('40,20 64,44 52,68 28,68 16,44','#E6C9A0')+P_('40,20 16,44 28,68 40,68','#D4AE80')+P_('40,20 64,44 52,68 40,68','#C79A6B')+P_('40,28 40,68 34,68 26,44','#EBD5B2'),
chicken:P_('24,18 56,18 66,40 48,58 22,44','#E3A06B')+P_('24,18 56,18 40,36','#EFB98A')+P_('40,36 66,40 48,58','#C98250')+P_('44,56 56,62 62,70 52,72 44,66','#F6EADA')+P_('52,72 62,70 66,76 56,78','#D8C9A8'),
apple:P_('40,22 62,24 68,46 54,68 40,64 26,68 12,46 18,24','#C8503A')+P_('40,22 18,24 12,46 26,68 40,64','#D9644A')+P_('40,22 62,24 68,46 54,68 40,64','#A83F2D')+P_('40,22 40,10 48,6 46,18','#6B4430')+P_('46,16 62,8 60,22','#7C9A68'),
gum:P_('12,26 68,22 70,56 14,60','#7EB6A8')+P_('12,26 40,24 42,58 14,60','#9CCDBF')+P_('40,24 68,22 70,56 42,58','#5F9A8C')+P_('26,38 36,34 40,42 30,46','#F6EADA')+P_('44,36 56,34 54,44 44,46','#F6EADA'),
carrot:P_('18,34 62,26 70,36 26,56','#E88A3A')+P_('18,34 62,26 40,40','#F2A55E')+P_('26,56 70,36 40,40','#C46F26')+P_('62,26 66,12 72,14 70,36','#7C9A68')+P_('62,26 74,18 70,30','#9FB87C'),
nut:P_('40,12 62,22 66,46 50,66 30,66 14,46 18,22','#D9B98A')+P_('40,12 18,22 14,46 30,66 40,40','#E8CFA3')+P_('40,12 62,22 66,46 50,66 40,40','#C79F6B'),
clock:P_('40,8 62,16 72,38 62,62 40,72 18,62 8,38 18,16','#E8D8B8')+P_('40,8 18,16 8,38 40,38','#F6EADA')+P_('40,38 72,38 62,62 40,72','#C9B48A')+P_('38,18 42,18 42,40 38,40','#1E3440')+P_('40,38 56,46 54,50 38,42','#1E3440'),
tail:P_('12,64 22,40 40,24 60,18 66,28 48,36 34,50 24,66','#C8A06B')+P_('12,64 22,40 40,24 34,50','#D9B98A')+P_('60,18 66,28 48,36 40,24','#B58850')+P_('60,18 70,12 72,22 66,28','#F6EADA'),
face:P_('40,10 64,20 70,44 56,66 24,66 10,44 16,20','#E0B88A')+P_('40,10 16,20 10,44 24,66 40,40','#EBCBA3')+P_('26,34 34,34 34,42 26,42','#1E3440')+P_('46,34 54,34 54,42 46,42','#1E3440')+P_('28,58 40,50 52,58 40,54','#1E3440')+P_('10,20 4,8 20,14','#B58850')+P_('70,20 76,8 60,14','#B58850'),
nose:P_('14,34 66,34 66,50 52,64 28,64 14,50','#E3C9A0')+P_('14,34 40,34 40,64 28,64 14,50','#EBD8B6')+P_('30,40 50,40 58,48 40,60 22,48','#1E3440')+P_('34,44 46,44 40,50','#4A5F69'),
paw:P_('40,38 56,48 58,62 40,68 22,62 24,48','#B58850')+P_('40,38 24,48 22,62 40,68','#C8A06B')+P_('12,36 20,26 26,34 22,44 14,44','#B58850')+P_('28,22 36,12 44,20 40,32 30,32','#C8A06B')+P_('46,20 54,12 62,22 56,32 48,32','#B58850')+P_('58,34 64,26 72,36 66,44 58,44','#C8A06B'),
book:P_('10,18 38,22 38,66 10,62','#5F7685')+P_('42,22 70,18 70,62 42,66','#7E96A4')+P_('38,22 42,22 42,66 38,66','#3d5462')+P_('16,28 32,30 32,34 16,32','#F6EADA')+P_('48,30 64,28 64,32 48,34','#F6EADA'),
coin:P_('14,56 40,48 66,56 66,64 40,72 14,64','#B8872E')+P_('14,56 40,48 40,72 14,64','#D9A03B')+P_('14,42 40,34 66,42 66,50 40,58 14,50','#C9962F')+P_('14,42 40,34 40,58 14,50','#E8B54E')+P_('20,24 40,18 60,24 60,30 40,36 20,30','#D9A03B')+P_('20,24 40,18 40,36 20,30','#F2C46D')};
return `<svg class="ci" viewBox="0 0 80 80" aria-hidden="true">${m[k]||''}</svg>`},
FI=['choc','chicken','grape','onion','apple','gum','carrot','nut'],MI=['clock','tail','face','nose','paw','book'];
const labInit=()=>{if(m._lab)return;m._lab=1;const P=$('#lpn',m),img=A[dk],E=(h)=>h,
FDa=[
['煮熟的雞胸肉',1,'無調味、去骨、煮熟，是很好的蛋白質點心。','f_chicken','meat'],
['無調味水煮蛋',1,'煮熟、不加鹽，是好吸收的蛋白質，適量當點心。','f_egg','egg'],
['蘋果（去籽）',1,'去掉籽和芯、切小塊，可以當清脆的點心。','f_apple','fruitA'],
['藍莓',1,'少量新鮮藍莓，熱量低，是健康的小點心。','f_blueberries','fruitB'],
['香蕉',1,'適量可以，但糖分偏高，只能當偶爾的小獎勵。','f_banana','fruitD'],
['紅蘿蔔',1,'生或煮熟都可以，適量，當作低熱量的零食。','f_carrot','vegA'],
['小黃瓜',1,'低熱量、脆脆的，夏天很適合當點心。','f_cucumber','vegB'],
['煮熟的南瓜',1,'去皮去籽、煮軟，少量可以加在飯裡。','f_pumpkin','pumpkin'],
['巧克力',0,'裡面有狗狗身體很難排出的成分，會中毒，嚴重時會全身發抖抽搐。','f_chocolate','choc'],
['葡萄／葡萄乾',0,'可能讓狗狗的腎臟突然壞掉，吃一點點也很危險。','f_grapes','grape'],
['洋蔥',0,'會破壞血液，讓狗狗貧血，煮熟或做成粉也一樣。','f_onion','allium'],
['大蒜',0,'和洋蔥是同一類，一樣會傷害血液，生的熟的都不能給。','f_garlic','allium2'],
['木糖醇口香糖',0,'木糖醇會讓狗狗的血糖一下子變得很低，還會傷害肝臟，非常危險。','f_gum','xylitol'],
['咖啡',0,'含咖啡因，會讓心跳加快、不安，嚴重會抽搐。','f_coffee','caffeine'],
['酒精',0,'狗狗對酒精很敏感，喝一點點就可能昏睡、身體變冷，甚至有生命危險。','f_alcohol','alcohol'],
['夏威夷豆',0,'會引起無力、嘔吐與發抖，也不要給。','f_macadamia','nut']
],
BQa=[
['尾巴夾在後腿之間、耳朵向後貼平、身體縮小',['牠很害怕或不安','牠很開心','牠想玩'],0,'夾尾巴、耳朵貼平是害怕的訊號。這時不要硬抱，給牠空間。','fear'],
['躲到沙發後面，不肯出來，身體微微發抖',['牠在跟你玩捉迷藏','牠很害怕，需要安靜的空間','牠想睡覺'],1,'躲起來是在找安全感。不要硬拉牠出來，讓牠自己慢慢走出來。','fear'],
['前腳伸直、屁股翹高、尾巴搖個不停',['牠想攻擊','牠想玩','牠不舒服'],1,'這是「玩耍鞠躬」，是狗狗邀請你一起玩的訊號。','play'],
['把玩具叼到你面前放下，眼睛看著你',['牠想邀請你一起玩','牠想把東西藏起來','牠肚子餓'],0,'叼玩具過來，通常是在邀請你互動，不是要你搶走它。','play'],
['一直舔嘴唇、打哈欠、把頭轉開（不是因為睏）',['牠很放鬆','牠有點壓力，希望你別再靠近','牠肚子餓'],1,'這些叫「安撫訊號」，代表牠有壓力，請放慢或停止互動。','stress'],
['一直重複舔自己的腳，舔到發紅',['牠在享受','牠可能無聊、焦慮，或腳不舒服','牠想洗澡'],1,'偶爾舔很正常，但一直舔停不下來，可能是壓力大、過敏或會痛，要多觀察，也要請大人帶牠看醫生。','stress'],
['背上的毛豎起、身體僵硬、低吼',['牠在撒嬌','牠在警告，請保持距離','牠想握手'],1,'低吼是溝通，不是壞行為。先退開，不要責罵，找出原因。','warn'],
['皺起鼻子、露出牙齒、身體往前壓低',['牠在微笑','牠在強烈警告，請立刻退後','牠想打哈欠'],1,'露牙是很明確的警告。慢慢退開、不要盯著牠、不要伸手。','warn'],
['突然停下不動、身體僵直、盯著你不放',['牠在發呆','牠情緒升高，可能下一步會有反應','牠想睡覺'],1,'「僵住」是情緒升高的訊號，先停止動作，慢慢拉開距離。','freeze'],
['肚子翻出來，全身鬆鬆軟軟',['牠很放鬆、信任你','牠要攻擊','牠生病了'],0,'身體鬆軟、翻肚，通常代表很安心。但不是每次都想被摸，要看牠的表情。','relax'],
['趴著把下巴放在地上，眼睛溫柔地看著你',['牠很放鬆，想待在你身邊','牠在生氣','牠想逃跑'],0,'放鬆趴著又看著你，是安心、想陪伴的樣子。','relax'],
['嘴巴微張、舌頭放鬆垂下、眼神柔和',['牠很放鬆又開心','牠很緊張','牠要咬人'],0,'放鬆的臉部表情，嘴巴軟軟、眼睛瞇瞇，是心情好的訊號。','happy'],
['互動結束後，像剛洗完澡一樣用力甩全身',['牠冷了','牠在釋放壓力、重新放鬆','牠身上有跳蚤'],1,'這叫「甩身」，是狗狗把緊張或興奮甩掉的方式。','shake'],
['耳朵向前豎起、眼睛盯著前方、身體微微前傾',['牠很專注，注意到了什麼','牠想睡覺','牠要大便'],0,'這是專心注意的姿勢。牠正在看清楚前面有什麼，先不要突然打斷牠。','alert'],
['抬起一隻前腳停在半空，眼睛盯著前方',['牠在握手','牠很專注，正在觀察或鎖定目標','牠腳受傷了'],1,'抬起一隻腳不動，代表牠非常專心，常常是好奇或準備要行動了。','alert'],
['尾巴低低地、慢慢左右擺，身體鬆鬆的',['牠很生氣','牠放鬆又友善','牠肚子痛'],1,'放鬆的身體加上緩慢的擺尾，是友善安心的訊號。','friendly'],
['用鼻子輕輕頂你的手，把頭靠在你的腿上',['牠在要求關注與親近','牠想攻擊你','牠要上廁所'],0,'頂手、靠腿，是在表達親近，也是在邀請你摸摸牠。','friendly'],
['眼睛睜很大、露出眼白、頭微微別開',['牠很放鬆','牠覺得不安，想要空間','牠想吃東西'],1,'露出眼白（鯨魚眼）是壓力訊號，請先停止靠近或撫摸。','whale'],
['在草地上一直低頭聞，走走停停',['牠在用鼻子認識這個地方','牠生病了','牠在生氣'],0,'聞一聞是狗狗認識世界的方法，讓牠多聞一下，可以動動腦，也能放鬆。','sniff'],
['追著自己的尾巴轉圈圈',['牠可能在玩，也可能無聊或壓力大','牠一定生病了','牠在警告你'],0,'偶爾追尾巴是在玩；如果常常追、停不下來，可能是無聊或緊張，要多帶牠活動、多陪牠。','tailc']
],
MYa=[
['狗的 1 歲，等於人的 7 歲。',1,'迷思。狗的前兩年長得特別快，1 歲大約等於人類 15 歲，2 歲大約 24 歲，之後每年大約再加 4～6 歲，體型越大加越多。','clock','age'],
['狗搖尾巴，就代表牠很開心。',1,'迷思。搖尾巴代表牠心情很激動，可能是開心，也可能是緊張。要看尾巴的高度、搖的速度和全身的樣子。','tail','wag'],
['狗做錯事後的「愧疚表情」，代表牠知道自己錯了。',1,'迷思。那通常是牠對你情緒的反應，不是在反省。事後責罵，牠不會懂是為了什麼。','face','guilt'],
['狗的鼻子乾，就代表生病了。',1,'迷思。鼻子乾或濕，會跟著睡覺和環境改變。要看牠想不想吃飯、有沒有精神、有沒有吐或拉肚子。','nose','nose'],
['狗每天需要固定的散步和聞一聞的時間。',0,'是真的。散步不只是運動，聞一聞也是牠認識世界、動動腦的方法。','paw','walk'],
['老狗學不會新東西。',1,'迷思。老狗仍然能學，只是要更有耐心，用短時間、多鼓勵的方式。','book','old'],
['狗吃草，就代表牠生病了。',1,'迷思。偶爾吃草很常見，原因很多。若頻繁嘔吐或精神不好，才需要找獸醫。','paw','grass'],
['夏天把狗剃光，牠會比較涼快。',1,'迷思。毛可以擋熱、保護皮膚，剃光反而容易曬傷。想讓牠涼快，要待在陰涼的地方、多喝水，也不要在最熱的時候出門。','tail','shave'],
['狗需要定期打疫苗與驅蟲。',0,'是真的。打預防針和驅蟲，可以預防很嚴重的病，要照獸醫說的時間去做。','book','vax'],
['狗只看得到黑白的世界。',1,'迷思。狗看得到藍色和黃色，只是分不太清楚紅色和綠色，也看得沒有人清楚。','face','color'],
['狗的嘴巴比人的嘴巴乾淨。',1,'迷思。狗嘴裡一樣有大量細菌，舔傷口或親嘴都不是好主意。','nose','mouth'],
['結紮（讓狗狗不能生小狗的手術）之後，狗一定會變胖變笨。',1,'迷思。結紮不會讓狗狗變笨，只是身體用掉的熱量變少了，控制吃的量、多運動，就不會變胖。','clock','neuter'],
['狗越常洗澡越乾淨、越健康。',1,'迷思。洗太多次會把皮膚的保護油洗掉，讓皮膚又乾又癢。很多狗狗大約 4～8 週洗一次，還是要看牠的毛和皮膚狀況，也可以請大人問獸醫或美容師。','paw','bath'],
['混種狗一定比純種狗健康。',1,'迷思。混種狗比較少得到某些天生的病，但不代表一定健康，還是要定期健康檢查。','tail','mix'],
['大型犬一定要有大院子才能養。',1,'迷思。重點是每天足夠的運動、陪伴與訓練，而不是房子或院子的大小。','paw','space'],
['小型犬不用出門散步。',1,'迷思。小型犬一樣需要運動、聞一聞和認識新朋友，只待在家裡容易無聊、緊張。','paw','small'],
['啃骨頭可以幫狗清潔牙齒。',1,'迷思。硬骨頭可能把牙齒咬斷、刺傷肚子。好好刷牙、用適合的潔牙用品才可靠。','book','bone'],
['打狗的鼻子，狗就會學乖。',1,'迷思。打罵只會讓牠怕你，還可能變得會咬人或逃跑。做對的時候給獎勵，才真的有用。','face','hit'],
['狗聽得懂很長的人話，只是故意不理你。',1,'迷思。牠主要是聽你的語氣、看你的手勢，還有每次都一樣的口令來學。話太長，只會讓牠聽不懂。','face','talk'],
['夏天絕對不能把狗單獨留在車內。',0,'是真的。車子裡的溫度幾分鐘就會變得超高，狗狗很容易中暑，甚至會死掉。','clock','car'],
['狗需要定期刷牙與口腔檢查。',0,'是真的。牙結石和牙齦生病很常見，還會影響全身健康，從小習慣刷牙最好。','book','teeth'],
['老年犬每年至少要健康檢查一次。',0,'是真的。老狗生病變嚴重得很快，定期檢查才能早點發現腎臟、心臟、關節的問題。','nose','senior'],
['狗需要慢慢練習，才學得會一個人在家。',0,'是真的。自己在家也要練習：從很短的時間開始，慢慢拉長，牠就比較不會因為你離開而緊張。','clock','alone'],
['結紮後需要調整食量與運動量。',0,'是真的。結紮後身體用掉的熱量會變少，不調整就容易變胖。','tail','neuter']
],
CO={1:[18000,12000,6000,9000],2:[30000,15000,8000,12000],3:[48000,20000,12000,15000]},
sh=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
let FD,BQ,MY;const PV=new Set();
const pg=(a,n,qt)=>{let pl=sh(a);pl=pl.filter(x=>!PV.has(x[0])).concat(pl.filter(x=>PV.has(x[0])));const out=[],used=new Set(),add=x=>{out.push(x);used.add(x[4])};
if(qt)for(const k in qt){let c=0;for(const x of pl){if(c>=qt[k])break;if(String(x[1])==k&&!used.has(x[4])&&!out.includes(x)){add(x);c++}}}
for(const x of pl){if(out.length>=n)break;if(!out.includes(x)&&!used.has(x[4]))add(x)}a.forEach(x=>PV.delete(x[0]));out.forEach(x=>PV.add(x[0]));return sh(out)},
roll=()=>{FD=pg(FDa,8,{1:4,0:4});MY=pg(MYa,6,{1:3,0:2});BQ=pg(BQa,6)};roll();
const SZB={1:['博美犬','馬爾濟斯'],2:['米克斯','柴犬','柯基犬'],3:['哈士奇','黃金獵犬']},szOf=b=>b=='貴賓犬'?1:+Object.keys(SZB).find(k=>SZB[k].includes(b))||2,ageNote=a=>a<=2?'幼年與青年期長得特別快，生活規則要在這時建立。':a<=7?'壯年期：體力很好，每天的運動、陪伴和練習都不能少。':a<=11?'開始變老：每年都要做健康檢查，運動和吃的東西都要跟著改。':'老年：看醫生和照顧的花費可能會變多，也更需要家人的陪伴。';
const R={br:S.b,sz:szOf(S.b),age:3,cs:2,cy:14,g:0,i:0,b:0,fs:0,fn:0,bi:0,bs:0,my:0,mn:0};
const human=(y,s)=>{const f=[15,24,s==3?6:s==1?4:5];return y==1?f[0]:y==2?f[1]:f[1]+(y-2)*f[2]};
const seg=(id,v,L)=>`<div class="sg" id="${id}">${L.map(([k,n])=>`<button data-v="${k}" class="${k==v?'on':''}">${n}</button>`).join('')}</div>`;
const draw=[()=>{const h=human(R.age,R.sz);return `<div class="lart nb">${LP(11,['#F6D3A0','#F0B57A','#E59A62','#D98262'],600,450,8,6)}<img src="${A[B[R.br].k]}" alt=""><span class="lbub">我現在相當於人類 ${h} 歲</span></div><div class="lbody"><h3><span class="nb">狗狗的 1 歲，</span><span class="nb">不等於人的 1 歲。</span></h3><p class="lx">牠的時間走得比你快。拉動看看，牠現在大約是人類的幾歲（這是估算，每隻狗不一樣）。</p>${seg('szA',R.sz,[[1,'小型'],[2,'中型'],[3,'大型']])}<label class="slx"><span>狗狗 <b>${R.age}</b> 歲</span><input type="range" id="agR" min="1" max="16" value="${R.age}"></label><div class="aout"><span>相當於人類</span><b>${h}</b><span>歲</span></div><p class="lnote">${ageNote(R.age)}</p></div>`},
()=>`<div class="lbody wide"><div class="ftop"><h3>這個，能給牠吃嗎？</h3><span class="sc3">答對 ${R.fs} / ${R.fn}</span></div><p class="lx">點「可以」或「不行」，翻開看理由。有些人類的日常食物，對牠是毒。</p><div class="fgd">${FD.map((f,i)=>`<div class="fc ${R.fd&&R.fd[i]!=null?'fl '+(R.fd[i]==f[1]?'ok':'no'):''}" data-i="${i}"><div class="ff"><img class="fim" src="${A[FD[i][3]]}" alt=""><b>${f[0]}</b><div><button data-ans="1">可以</button><button data-ans="0">不行</button></div></div><div class="fb"><b>${f[1]?'可以':'不行'}</b><span>${f[2]}</span></div></div>`).join('')}</div><button class="lk" data-lr="f">重新玩一次</button></div>`,
()=>{const q=BQ[R.bi],o=R.bo||(R.bo=sh(q[1].map((t,j)=>[t,j])));return `<div class="lart">${LP(23+R.bi,['#CFE0C0','#A9CBA4','#8FBC9A','#7DA8A8'],600,450,8,6)}<img class="${S.b=='柴犬'?'shf':''}" src="${S.b=='柴犬'?A.shF:img}" alt=""><span class="lbub cue">${q[0]}</span></div><div class="lbody"><div class="ftop"><h3>牠在說什麼？</h3><span class="sc3">${R.bi+1} / ${BQ.length}</span></div><p class="lx">看看牠的身體語言，猜猜牠現在的感受。</p><div class="bo">${o.map(([t,j])=>`<button data-bj="${j}" class="${R.bd!=null?(j==q[2]?'ok':j==R.bd?'no':'dim'):''}">${t}</button>`).join('')}</div>${R.bd!=null?`<p class="why">${q[3]}</p><button class="tr2 sm" data-lr="bn">${R.bi<BQ.length-1?'下一題 →':'再玩一次'}</button>`:''}</div>`},
()=>{const c=CO[R.cs],yr=R.cy,first=20000,gr=R.g?c[3]*yr:0,ins=R.i?15000*yr:0,bd=R.b?12000*yr:0,rows=[['食物',c[0]*yr],['醫療',c[1]*yr],['用品與訓練',c[2]*yr+first],['美容',gr],['保險',ins],['出遊寄宿',bd]],tot=rows.reduce((a,x)=>a+x[1],0),mx=Math.max(...rows.map(x=>x[1]));return `<div class="lbody wide"><h3>一輩子，要準備多少？</h3><p class="lx">選選看狗狗的大小和照顧方式，算算牠一輩子大約要花多少錢。這是估算，實際花費請和家長一起查查看。</p><div class="cctl">${seg('szC',R.cs,[[1,'小型'],[2,'中型'],[3,'大型']])}<label class="slx"><span>壽命 <b>${yr}</b> 年</span><input type="range" id="cyR" min="10" max="17" value="${yr}"></label><div class="chp2"><button data-o="g" class="${R.g?'on':''}">定期美容</button><button data-o="i" class="${R.i?'on':''}">寵物保險</button><button data-o="b" class="${R.b?'on':''}">每年出遊寄宿</button></div></div><div class="cout"><div class="ctot">${IC('coin')}<span>NT$</span><b>${tot.toLocaleString()}</b><em>平均每月約 NT$ ${Math.round(tot/yr/12).toLocaleString()}</em></div><div class="cbs">${rows.map(r=>`<div class="mbr"><span>${r[0]}</span><i><s style="width:${r[1]?Math.max(3,r[1]/mx*100):0}%"></s></i><b>${r[1]?Math.round(r[1]/1000)+'K':'—'}</b></div>`).join('')}</div></div></div>`},
()=>`<div class="lbody wide"><div class="ftop"><h3>是真的，還是迷思？</h3><span class="sc3">答對 ${R.my} / ${R.mn}</span></div><p class="lx">先猜，再翻開卡片。</p><div class="myg">${MY.map((x,i)=>`<div class="mc ${R.md&&R.md[i]!=null?'fl '+(R.md[i]==x[1]?'ok':'no'):''}" data-i="${i}"><div class="mf"><img class="mim" src="${A['m_'+x[4]]}" alt=""><b>${x[0]}</b><div><button data-ma="0">是真的</button><button data-ma="1">是迷思</button></div></div><div class="mb2"><b>${x[1]?'迷思':'是真的'}</b><span>${x[2]}</span></div></div>`).join('')}</div><button class="lk" data-lr="m">重新玩一次</button></div>`];
const show=(i)=>{R.t=i;m.dataset.th=i;$$('#ltb button',m).forEach((b,k)=>b.classList.toggle('on',k==i));P.innerHTML=`<article class="lpa${R.na&&i==0?' na':''}">${draw[i]()}</article>`};
$('#ltb',m).addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b){R.na=0;show(+b.dataset.l)}});
P.addEventListener('input',e=>{if(e.target.id=='agR'){qrec(0);R.age=+e.target.value;const h=human(R.age,R.sz);P.querySelector('.lbub').textContent='我現在相當於人類 '+h+' 歲';P.querySelector('.slx b').textContent=R.age;P.querySelector('.aout b').textContent=h;P.querySelector('.lnote').textContent=ageNote(R.age)}else if(e.target.id=='cyR'){qrec(3);R.cy=+e.target.value;show(3);$('#cyR',m).focus()}});
P.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
if(t.closest('#szA')){qrec(0);const v=+t.dataset.v;R.sz=v;if(szOf(R.br)!=v){const L=SZB[v];R.br=L[Math.floor(Math.random()*L.length)]}R.na=1;show(0)}else if(t.closest('#szC')){qrec(3);R.cs=+t.dataset.v;show(3)}
else if(t.dataset.o){qrec(3);R[t.dataset.o]=R[t.dataset.o]?0:1;show(3)}
else if(t.dataset.ans!=null){const c=t.closest('.fc'),i=+c.dataset.i;R.fd=R.fd||{};if(R.fd[i]!=null)return;R.fd[i]=+t.dataset.ans;R.fn++;if(R.fd[i]==FD[i][1])R.fs++;qrec(1,R.fd[i]==FD[i][1]);show(1)}
else if(t.dataset.bj!=null){if(R.bd!=null)return;R.bd=+t.dataset.bj;R.bn=(R.bn||0)+(R.bd==BQ[R.bi][2]?1:0);qrec(2,R.bd==BQ[R.bi][2]);window.achLab&&achLab('bq',R.bd==BQ[R.bi][2]);show(2)}
else if(t.dataset.lr=='bn'){R.bi=(R.bi+1)%BQ.length;if(R.bi==0)BQ=pg(BQa,6);R.bd=null;R.bo=null;show(2)}
else if(t.dataset.ma!=null){const c=t.closest('.mc'),i=+c.dataset.i;R.md=R.md||{};if(R.md[i]!=null)return;R.md[i]=+t.dataset.ma;R.mn++;if(R.md[i]==MY[i][1])R.my++;qrec(4,R.md[i]==MY[i][1]);show(4)}
else if(t.dataset.lr=='f'){FD=pg(FDa,8,{1:4,0:4});R.fd={};R.fs=0;R.fn=0;show(1)}else if(t.dataset.lr=='m'){MY=pg(MYa,6,{1:3,0:2});R.md={};R.my=0;R.mn=0;show(4)}});
show(0)};
labInit();m.focus();}
cover();setTimeout(wbPop,RM?0:700);
