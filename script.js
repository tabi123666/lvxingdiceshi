const DIMENSIONS = ['美食', '历史', '自然', '都市', '文艺', '冒险', '海滨', '养生'];

const QUESTIONS = [
    {
        text: '假期的最后一晚，回想这趟旅行，最让你回味的是什么？',
        options: [
            { text: '那几顿吃到扶墙、念念不忘的美食', scores: {美食: 3, 都市: 1} },
            { text: '站在千年古迹前、突然安静下来的那一刻', scores: {历史: 3, 文艺: 1} },
            { text: '山顶或湖边那个让你屏住呼吸的风景', scores: {自然: 3, 冒险: 1} },
            { text: '什么都不用管、彻底放松的那种舒坦', scores: {养生: 3, 海滨: 1} }
        ]
    },
    {
        text: '深夜路过一座陌生城市，哪种声音最吸引你循声走过去？',
        options: [
            { text: '大排档的喧闹，和炒锅滋啦作响', scores: {美食: 3, 都市: 1} },
            { text: '老街深处飘来的戏曲声或钟声', scores: {历史: 2, 文艺: 2} },
            { text: '一浪接一浪拍打堤岸的海潮', scores: {海滨: 3, 养生: 1} },
            { text: '商圈里此起彼伏的音乐和人流', scores: {都市: 3, 文艺: 1} }
        ]
    },
    {
        text: '整理旅行照片时，哪一类是你最想珍藏的？',
        options: [
            { text: '色香味俱全的美食特写', scores: {美食: 3} },
            { text: '博物馆和古建筑的精致细节', scores: {历史: 3, 文艺: 1} },
            { text: '大山大海的壮阔空镜', scores: {自然: 3, 海滨: 1} },
            { text: '街头巷尾和那些有意思的小店', scores: {都市: 2, 文艺: 2} }
        ]
    },
    {
        text: '走在一条旧巷子里，最先让你停下脚步的是什么？',
        options: [
            { text: '一家排着队、香味飘出来的小馆子', scores: {美食: 3, 都市: 1} },
            { text: '斑驳的门匾、老墙上模糊的刻字', scores: {历史: 3, 文艺: 1} },
            { text: '藏在深处的旧书店或安静咖啡馆', scores: {文艺: 3, 养生: 1} },
            { text: '光影正好、随手一拍就出片的角落', scores: {都市: 2, 文艺: 2} }
        ]
    },
    {
        text: '一趟旅行结束，哪件事做到了会让你觉得最圆满？',
        options: [
            { text: '把当地最有名的那道菜吃个痛快', scores: {美食: 3, 养生: 1} },
            { text: '走进那座非看不可的古迹或展馆', scores: {历史: 3, 文艺: 1} },
            { text: '赶上好天气，看到心心念念的风景', scores: {自然: 3, 海滨: 1} },
            { text: '节奏松弛，好好歇够、充满电回来', scores: {养生: 3, 都市: 1} }
        ]
    },
    {
        text: '朋友从你推荐的地方回来，说了句什么会让你最有成就感？',
        options: [
            { text: '"你带我去的那几家，太会吃了"', scores: {美食: 3, 都市: 1} },
            { text: '"那地方真有故事，越待越有味道"', scores: {历史: 3, 文艺: 1} },
            { text: '"整个人都被治愈了，太放松了"', scores: {养生: 3, 海滨: 1} },
            { text: '"太刺激了，玩到了平时玩不到的"', scores: {冒险: 3, 自然: 1} }
        ]
    },
    {
        text: '旅途中临时多出一整天空闲，你的第一个念头是什么？',
        options: [
            { text: '去把攻略里收藏很久的那家店吃了', scores: {美食: 3, 都市: 1} },
            { text: '再回那片老城区，慢慢逛透', scores: {历史: 3, 文艺: 1} },
            { text: '往城外跑，找片山水待上一天', scores: {自然: 3, 冒险: 1} },
            { text: '睡到自然醒，把节奏彻底放慢', scores: {养生: 3, 海滨: 1} }
        ]
    },
    {
        text: '同样是"累"，哪一种最让你觉得值得？',
        options: [
            { text: '为一口美食排两小时队、跑半座城', scores: {美食: 3, 都市: 1} },
            { text: '在博物馆和古迹里走到腿软', scores: {历史: 3, 文艺: 1} },
            { text: '爬到山顶、徒步一整天的那种畅快', scores: {冒险: 3, 自然: 1} },
            { text: '度假就该躺平，最好一点都别累', scores: {养生: 3, 海滨: 1} }
        ]
    },
    {
        text: '理想的旅途清晨，你希望被什么唤醒？',
        options: [
            { text: '楼下早点铺子飘上来的香味', scores: {美食: 3, 都市: 1} },
            { text: '古镇里第一缕炊烟和渐起的市声', scores: {历史: 2, 文艺: 2} },
            { text: '窗外的鸟叫、风声和满眼绿意', scores: {自然: 3, 养生: 1} },
            { text: '拉开窗帘就是一整片海和阳光', scores: {海滨: 3, 养生: 1} }
        ]
    },
    {
        text: '离开一座城市前，你最想带走什么当纪念？',
        options: [
            { text: '一包只有当地才买得到的吃食', scores: {美食: 3, 都市: 1} },
            { text: '一本讲这座城前世今生的书', scores: {历史: 3, 文艺: 1} },
            { text: '一件手作小物或非遗手工艺品', scores: {文艺: 3, 历史: 1} },
            { text: '海边捡的贝壳、或山里带回的石头', scores: {自然: 2, 海滨: 2} }
        ]
    },
    {
        text: '一趟旅行值回票价，通常是因为它给了你什么？',
        options: [
            { text: '嘴巴和胃前所未有的满足', scores: {美食: 3, 养生: 1} },
            { text: '一种"原来如此"的通透和见识', scores: {历史: 3, 文艺: 1} },
            { text: '被天地震撼、感到自己渺小的时刻', scores: {自然: 3, 冒险: 1} },
            { text: '久违的、彻底放空的松弛感', scores: {养生: 3, 海滨: 1} }
        ]
    },
    {
        text: '用一句话概括你的旅行风格，哪句最像你？',
        options: [
            { text: '"跟着胃走，好吃最重要"', scores: {美食: 3, 都市: 1} },
            { text: '"每到一处，都想弄懂它的来龙去脉"', scores: {历史: 3, 文艺: 1} },
            { text: '"偏爱人少的野路子，越原始越带劲"', scores: {冒险: 3, 自然: 1} },
            { text: '"哪里舒服待哪里，出来就是为了歇"', scores: {养生: 3, 海滨: 1} }
        ]
    },
    {
        text: '挑住处时，同样的价格，哪一点最打动你？',
        options: [
            { text: '楼下就是夜市，觅食超方便', scores: {美食: 3, 都市: 1} },
            { text: '本身就是老宅院，住进去就有味道', scores: {历史: 3, 文艺: 1} },
            { text: '推开窗就是山水，风景管够', scores: {自然: 2, 海滨: 2} },
            { text: '有温泉大浴缸，能好好泡个澡', scores: {养生: 3, 都市: 1} }
        ]
    },
    {
        text: '拿到一份排得满满的行程表，你的第一反应是？',
        options: [
            { text: '按图索骥，一家家店打卡最踏实', scores: {美食: 2, 都市: 2} },
            { text: '挺好，正好把该看的都系统看一遍', scores: {历史: 3, 文艺: 1} },
            { text: '留点空白吧，我想随时改路线', scores: {冒险: 3, 自然: 1} },
            { text: '太赶了，度假就该悠着点', scores: {养生: 3, 海滨: 1} }
        ]
    },
    {
        text: '夜幕降临，哪一幅画面最吸引你走进去？',
        options: [
            { text: '热气腾腾的夜市、烟火升腾的大排档', scores: {美食: 3, 都市: 1} },
            { text: '亮起暖灯的老街，人声渐渐远去', scores: {历史: 2, 文艺: 2} },
            { text: '有海风的堤岸，远处渔火点点', scores: {海滨: 3, 养生: 1} },
            { text: '灯火通明的天际线、不夜的街区', scores: {都市: 3, 冒险: 1} }
        ]
    },
    {
        text: '给旅途中的自己选个"人设"，你最认哪一个？',
        options: [
            { text: '走到哪吃到哪、目标明确的觅食者', scores: {美食: 3, 都市: 1} },
            { text: '随身带本书、爱琢磨来历的观察者', scores: {历史: 2, 文艺: 2} },
            { text: '说走就走、爱探路的冒险家', scores: {冒险: 3, 自然: 1} },
            { text: '什么都不赶、只求松弛的度假者', scores: {养生: 3, 海滨: 1} }
        ]
    },
    {
        text: '有一个悠闲的下午，你最想用它来做什么？',
        options: [
            { text: '泡在老茶馆或咖啡馆里发呆', scores: {养生: 2, 文艺: 2} },
            { text: '一头扎进展馆和历史街区逛到关门', scores: {历史: 3, 文艺: 1} },
            { text: '在海边坐着，看潮起潮落', scores: {海滨: 3, 养生: 1} },
            { text: '扫街、探店，把新地方一个个打卡', scores: {都市: 3, 美食: 1} }
        ]
    },
    {
        text: '什么样的地方最容易让你冒出"真想住下来"的念头？',
        options: [
            { text: '遍地是好吃的、生活便利又热闹', scores: {美食: 2, 都市: 2} },
            { text: '有文化有底蕴、待着踏实的地方', scores: {历史: 3, 文艺: 1} },
            { text: '四季分明、推门就是山水的地方', scores: {自然: 3, 养生: 1} },
            { text: '面朝大海、节奏慢悠悠的地方', scores: {海滨: 3, 养生: 1} }
        ]
    },
    {
        text: '旅途中最让你兴奋的"未知"，通常是哪一种？',
        options: [
            { text: '下一家店会藏着什么惊喜的味道', scores: {美食: 3, 都市: 1} },
            { text: '转过街角，会撞见怎样一段旧时光', scores: {历史: 3, 文艺: 1} },
            { text: '翻过这道山梁，会是怎样的风景', scores: {自然: 2, 冒险: 2} },
            { text: '这座城市还藏着什么新鲜玩法', scores: {都市: 3, 文艺: 1} }
        ]
    },
    {
        text: '旅程结束，你最想发的朋友圈文案是哪一句？',
        options: [
            { text: '"此行不虚，吃到扶墙"', scores: {美食: 3, 养生: 1} },
            { text: '"见了世面，长了见识"', scores: {历史: 2, 文艺: 1, 都市: 1} },
            { text: '"天地辽阔，人很渺小"', scores: {自然: 3, 冒险: 1} },
            { text: '"久违的放松，满血复活"', scores: {养生: 3, 海滨: 1} }
        ]
    }
];

const CITIES = [
    {
        name: '北京',
        weights: {美食: 20, 历史: 30, 自然: 15, 都市: 28, 文艺: 18, 冒险: 8, 海滨: 0, 养生: 10},
        tags: ['历史文化', '皇家气派', '国际化'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Beijing%20Forbidden%20City%20at%20sunset%20with%20traditional%20Chinese%20architecture&image_size=landscape_16_9',
        attractions: [
            { name: '故宫', reason: '世界上现存规模最大、保存最为完整的木质结构古建筑群，见证了中国600年的历史变迁' },
            { name: '八达岭长城', reason: '万里长城的精华所在，气势磅礴，登上烽火台可俯瞰群山连绵' },
            { name: '颐和园', reason: '中国现存规模最大、保存最完整的皇家园林，被誉为"皇家园林博物馆"' },
            { name: '天坛', reason: '明清两代皇帝祭天祈谷的场所，建筑精美，文化底蕴深厚' }
        ]
    },
    {
        name: '上海',
        weights: {美食: 25, 历史: 12, 自然: 10, 都市: 35, 文艺: 22, 冒险: 10, 海滨: 15, 养生: 8},
        tags: ['摩登都市', '时尚前沿', '国际化'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Shanghai%20skyline%20at%20night%20with%20Oriental%20Pearl%20Tower%20and%20Bund&image_size=landscape_16_9',
        attractions: [
            { name: '外滩', reason: '上海的标志性景点，可欣赏到万国建筑博览群和陆家嘴天际线' },
            { name: '东方明珠', reason: '上海地标性建筑，登上观景台可俯瞰整个上海市区' },
            { name: '南京路步行街', reason: '中国最繁华的商业街之一，购物、美食、观光的绝佳去处' },
            { name: '豫园', reason: '上海著名的古典园林，充满江南水乡韵味，周边小吃众多' }
        ]
    },
    {
        name: '成都',
        weights: {美食: 35, 历史: 18, 自然: 15, 都市: 25, 文艺: 20, 冒险: 5, 海滨: 0, 养生: 28},
        tags: ['美食之都', '休闲慢生活', '熊猫故乡'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chengdu%20city%20with%20giant%20pandas%20and%20traditional%20tea%20houses&image_size=landscape_16_9',
        attractions: [
            { name: '宽窄巷子', reason: '成都历史文化街区，青石板路、老宅院，感受老成都的悠闲生活' },
            { name: '锦里', reason: '古色古香的商业街，汇集了各种四川特色小吃和手工艺品' },
            { name: '大熊猫基地', reason: '世界著名的大熊猫保护研究中心，可以近距离观看可爱的大熊猫' },
            { name: '武侯祠', reason: '纪念诸葛亮的祠堂，三国文化的重要遗址' }
        ]
    },
    {
        name: '重庆',
        weights: {美食: 35, 历史: 15, 自然: 20, 都市: 28, 文艺: 18, 冒险: 15, 海滨: 0, 养生: 12},
        tags: ['火锅之都', '山城魔幻', '热辣风情'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chongqing%20city%20with%20mountain%20roads%20and%20night%20neon%20lights&image_size=landscape_16_9',
        attractions: [
            { name: '洪崖洞', reason: '依山而建的吊脚楼群，夜晚灯火辉煌，宛如现实版的"千与千寻"' },
            { name: '解放碑', reason: '重庆的标志性建筑，繁华的商业中心，美食购物一应俱全' },
            { name: '长江索道', reason: '独特的过江交通工具，可欣赏长江两岸的山城风光' },
            { name: '磁器口古镇', reason: '重庆千年古镇，青石板路、老茶馆、特色小吃' }
        ]
    },
    {
        name: '西安',
        weights: {美食: 28, 历史: 35, 自然: 10, 都市: 20, 文艺: 15, 冒险: 5, 海滨: 0, 养生: 10},
        tags: ['十三朝古都', '兵马俑', '厚重历史'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xi%27an%20Terracotta%20Army%20museum%20ancient%20Chinese%20history&image_size=landscape_16_9',
        attractions: [
            { name: '兵马俑', reason: '世界第八大奇迹，秦始皇陵的地下军团，震撼人心' },
            { name: '大雁塔', reason: '唐代佛教建筑艺术的杰作，玄奘法师为保存佛经而建' },
            { name: '明城墙', reason: '中国现存规模最大、保存最完整的古代城垣' },
            { name: '回民街', reason: '西安著名的美食街区，汇集了各种西北特色小吃' }
        ]
    },
    {
        name: '杭州',
        weights: {美食: 25, 历史: 20, 自然: 28, 都市: 25, 文艺: 28, 冒险: 8, 海滨: 10, 养生: 22},
        tags: ['人间天堂', '西湖美景', '江南水乡'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Hangzhou%20West%20Lake%20with%20pagoda%20and%20traditional%20boats&image_size=landscape_16_9',
        attractions: [
            { name: '西湖', reason: '杭州的标志性景点，湖光山色，四季美景各异，文人墨客的最爱' },
            { name: '灵隐寺', reason: '中国著名的佛教寺院，香火旺盛，风景秀丽' },
            { name: '雷峰塔', reason: '白娘子传说的发源地，登上塔顶可俯瞰西湖全景' },
            { name: '西溪湿地', reason: '国家湿地公园，自然与人文完美融合的生态旅游胜地' }
        ]
    },
    {
        name: '苏州',
        weights: {美食: 22, 历史: 25, 自然: 22, 都市: 18, 文艺: 28, 冒险: 5, 海滨: 0, 养生: 25},
        tags: ['园林之都', '江南水乡', '雅致温婉'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Suzhou%20traditional%20garden%20with%20pavilions%20and%20rockery&image_size=landscape_16_9',
        attractions: [
            { name: '拙政园', reason: '中国四大名园之首，江南古典园林的典范' },
            { name: '留园', reason: '以建筑艺术精湛著称，空间布局巧妙，移步换景' },
            { name: '平江路', reason: '苏州古城的历史街区，小桥流水，古色古香' },
            { name: '寒山寺', reason: '因"枫桥夜泊"闻名天下，千年古刹，钟声悠扬' }
        ]
    },
    {
        name: '南京',
        weights: {美食: 22, 历史: 30, 自然: 18, 都市: 25, 文艺: 20, 冒险: 8, 海滨: 0, 养生: 15},
        tags: ['六朝古都', '民国风情', '历史厚重'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Nanjing%20ancient%20city%20wall%20and%20traditional%20architecture&image_size=landscape_16_9',
        attractions: [
            { name: '中山陵', reason: '孙中山先生的陵寝，气势恢宏，风景优美' },
            { name: '明孝陵', reason: '明朝开国皇帝朱元璋的陵墓，世界文化遗产' },
            { name: '夫子庙', reason: '南京的文化地标，秦淮河畔，夜景迷人' },
            { name: '总统府', reason: '中国近代史上重要的政治中心，中西合璧的建筑' }
        ]
    },
    {
        name: '广州',
        weights: {美食: 32, 历史: 20, 自然: 15, 都市: 30, 文艺: 18, 冒险: 8, 海滨: 20, 养生: 18},
        tags: ['美食天堂', '岭南文化', '开放包容'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guangzhou%20city%20with%20traditional%20Cantonese%20architecture%20and%20modern%20skyscrapers&image_size=landscape_16_9',
        attractions: [
            { name: '广州塔', reason: '广州的标志性建筑，可俯瞰珠江两岸美景' },
            { name: '陈家祠', reason: '岭南建筑艺术的瑰宝，精美的雕刻令人叹为观止' },
            { name: '沙面', reason: '历史租界区，欧式建筑林立，充满异国情调' },
            { name: '白云山', reason: '广州的"市肺"，登高望远，俯瞰全城' }
        ]
    },
    {
        name: '深圳',
        weights: {美食: 25, 历史: 5, 自然: 15, 都市: 35, 文艺: 20, 冒险: 15, 海滨: 25, 养生: 10},
        tags: ['创新之都', '年轻活力', '滨海城市'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Shenzhen%20skyline%20with%20modern%20skyscrapers%20and%20coastline&image_size=landscape_16_9',
        attractions: [
            { name: '深圳湾公园', reason: '美丽的滨海公园，可欣赏香港的天际线' },
            { name: '世界之窗', reason: '荟萃世界著名景点的微缩景观，一日游遍全球' },
            { name: '东部华侨城', reason: '集休闲、娱乐、观光于一体的大型旅游度假区' },
            { name: '莲花山公园', reason: '深圳的城市绿肺，山顶可俯瞰福田CBD' }
        ]
    },
    {
        name: '三亚',
        weights: {美食: 22, 历史: 5, 自然: 25, 都市: 18, 文艺: 15, 冒险: 12, 海滨: 35, 养生: 25},
        tags: ['热带天堂', '海滨度假', '阳光沙滩'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sanya%20tropical%20beach%20with%20palm%20trees%20and%20crystal%20clear%20water&image_size=landscape_16_9',
        attractions: [
            { name: '亚龙湾', reason: '天下第一湾，海水清澈，沙滩细腻，适合度假休闲' },
            { name: '天涯海角', reason: '三亚的标志性景点，寓意浪漫，情侣必去' },
            { name: '蜈支洲岛', reason: '中国最美的海岛之一，水质清澈，适合潜水' },
            { name: '南山寺', reason: '108米高的海上观音像，佛教圣地，风景优美' }
        ]
    },
    {
        name: '厦门',
        weights: {美食: 22, 历史: 15, 自然: 20, 都市: 18, 文艺: 30, 冒险: 8, 海滨: 30, 养生: 20},
        tags: ['文艺清新', '海岛风情', '浪漫邂逅'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xiamen%20Gulangyu%20island%20with%20colonial%20architecture%20and%20seaside&image_size=landscape_16_9',
        attractions: [
            { name: '鼓浪屿', reason: '文艺青年的天堂，欧式建筑、小巷深处的咖啡馆，充满浪漫气息' },
            { name: '曾厝垵', reason: '闽南特色渔村，汇集了各种美食和文艺小店' },
            { name: '环岛路', reason: '美丽的滨海公路，适合骑行或漫步，欣赏海景' },
            { name: '厦门大学', reason: '中国最美大学之一，校园风景优美，文艺气息浓厚' }
        ]
    },
    {
        name: '青岛',
        weights: {美食: 25, 历史: 18, 自然: 22, 都市: 22, 文艺: 22, 冒险: 12, 海滨: 32, 养生: 18},
        tags: ['海滨城市', '啤酒之都', '德式风情'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Qingdao%20coastal%20city%20with%20German%20architecture%20and%20red%20roofs&image_size=landscape_16_9',
        attractions: [
            { name: '栈桥', reason: '青岛的标志性景点，百年海上长廊，可远眺小青岛' },
            { name: '八大关', reason: '万国建筑博览苑，绿树成荫，风景优美' },
            { name: '崂山', reason: '中国海岸线第一高峰，山海相连，道教圣地' },
            { name: '啤酒博物馆', reason: '了解青岛啤酒的历史和酿造工艺，可品尝新鲜啤酒' }
        ]
    },
    {
        name: '大理',
        weights: {美食: 18, 历史: 20, 自然: 32, 都市: 8, 文艺: 28, 冒险: 15, 海滨: 18, 养生: 25},
        tags: ['风花雪月', '世外桃源', '慢生活'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dali%20Erhai%20Lake%20with%20traditional%20Bai%20ethnic%20architecture&image_size=landscape_16_9',
        attractions: [
            { name: '洱海', reason: '高原明珠，环湖骑行，欣赏湖光山色，感受宁静' },
            { name: '苍山', reason: '积雪皑皑的山峰，徒步登山，俯瞰大理城' },
            { name: '大理古城', reason: '千年古城，青石板路，白族建筑，充满民族风情' },
            { name: '喜洲古镇', reason: '保存完好的白族民居，品尝正宗的喜洲粑粑' }
        ]
    },
    {
        name: '丽江',
        weights: {美食: 18, 历史: 22, 自然: 30, 都市: 8, 文艺: 28, 冒险: 18, 海滨: 0, 养生: 22},
        tags: ['古城韵味', '纳西风情', '浪漫邂逅'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lijiang%20ancient%20town%20with%20traditional%20Naxi%20architecture%20and%20lanterns&image_size=landscape_16_9',
        attractions: [
            { name: '丽江古城', reason: '世界文化遗产，小桥流水，灯笼高挂，夜景迷人' },
            { name: '玉龙雪山', reason: '北半球最南端的雪山，冰川公园，壮丽无比' },
            { name: '束河古镇', reason: '比丽江古城更安静的古镇，原汁原味的纳西风情' },
            { name: '蓝月谷', reason: '湖水湛蓝如宝石，雪山倒影，宛如仙境' }
        ]
    },
    {
        name: '桂林',
        weights: {美食: 20, 历史: 15, 自然: 35, 都市: 12, 文艺: 22, 冒险: 12, 海滨: 0, 养生: 20},
        tags: ['山水甲天下', '喀斯特地貌', '漓江美景'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guilin%20karst%20mountains%20and%20Li%20River%20with%20bamboo%20rafts&image_size=landscape_16_9',
        attractions: [
            { name: '漓江', reason: '百里漓江，百里画廊，乘船游览，欣赏两岸奇峰' },
            { name: '阳朔', reason: '山水如画的小镇，西街热闹非凡，田园风光迷人' },
            { name: '象鼻山', reason: '桂林的城徽，形似大象饮水，桂林山水的象征' },
            { name: '遇龙河', reason: '漓江的支流，竹筏漂流，田园风光，宁静优美' }
        ]
    },
    {
        name: '张家界',
        weights: {美食: 18, 历史: 10, 自然: 38, 都市: 8, 文艺: 18, 冒险: 25, 海滨: 0, 养生: 15},
        tags: ['奇峰异石', '阿凡达', '户外探险'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Zhangjiajie%20national%20park%20with%20unique%20sandstone%20pillars&image_size=landscape_16_9',
        attractions: [
            { name: '天门山', reason: '世界最高的天然穿山溶洞，玻璃栈道，惊险刺激' },
            { name: '袁家界', reason: '《阿凡达》取景地，悬浮山奇观，令人叹为观止' },
            { name: '金鞭溪', reason: '穿行于奇峰之间的溪流，清凉宜人，风景如画' },
            { name: '十里画廊', reason: '连绵的奇峰，形态各异，宛如一幅山水画卷' }
        ]
    },
    {
        name: '拉萨',
        weights: {美食: 15, 历史: 25, 自然: 30, 都市: 8, 文艺: 20, 冒险: 30, 海滨: 0, 养生: 20},
        tags: ['日光之城', '宗教圣地', '高原风光'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lhasa%20Potala%20Palace%20with%20snow%20mountains%20in%20background&image_size=landscape_16_9',
        attractions: [
            { name: '布达拉宫', reason: '世界上海拔最高的宫殿群，藏传佛教圣地，气势恢宏' },
            { name: '纳木错', reason: '西藏三大圣湖之一，湖水湛蓝，远处雪山倒映' },
            { name: '大昭寺', reason: '藏传佛教最神圣的寺庙，香火旺盛' },
            { name: '八廓街', reason: '围绕大昭寺的转经道，充满藏族风情' }
        ]
    },
    {
        name: '昆明',
        weights: {美食: 20, 历史: 15, 自然: 28, 都市: 20, 文艺: 20, 冒险: 12, 海滨: 0, 养生: 30},
        tags: ['春城', '四季如春', '花卉之都'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Kunming%20city%20with%20flowers%20and%20spring%20weather%20all%20year%20round&image_size=landscape_16_9',
        attractions: [
            { name: '滇池', reason: '云南最大的淡水湖，环湖风光优美，冬季有大量红嘴鸥' },
            { name: '翠湖公园', reason: '昆明的城市绿肺，四季如春，樱花盛开时格外美丽' },
            { name: '石林', reason: '世界自然遗产，奇特的喀斯特地貌，石头千姿百态' },
            { name: '云南民族村', reason: '汇集云南25个少数民族的风情，体验多元文化' }
        ]
    },
    {
        name: '长沙',
        weights: {美食: 32, 历史: 20, 自然: 15, 都市: 28, 文艺: 22, 冒险: 10, 海滨: 0, 养生: 12},
        tags: ['美食之都', '娱乐之都', '星城'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Changsha%20city%20with%20modern%20skyline%20and%20night%20life&image_size=landscape_16_9',
        attractions: [
            { name: '岳麓山', reason: '长沙的城市名片，爱晚亭、岳麓书院，文化底蕴深厚' },
            { name: '橘子洲', reason: '湘江中的江心洲，青年毛泽东雕像，风景优美' },
            { name: '太平老街', reason: '长沙历史文化街区，汇集各种湖南特色小吃' },
            { name: '湖南卫视', reason: '中国最具影响力的电视台之一，可参观演播厅' }
        ]
    },
    {
        name: '武汉',
        weights: {美食: 28, 历史: 22, 自然: 20, 都市: 28, 文艺: 20, 冒险: 10, 海滨: 0, 养生: 15},
        tags: ['九省通衢', '江城', '江湖气息'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wuhan%20city%20with%20Yangtze%20River%20and%20Yellow%20Crane%20Tower&image_size=landscape_16_9',
        attractions: [
            { name: '黄鹤楼', reason: '中国四大名楼之一，"天下江山第一楼"，可俯瞰长江' },
            { name: '东湖', reason: '中国最大的城中湖，风景优美，适合骑行散步' },
            { name: '户部巷', reason: '武汉著名的美食街区，汇集各种湖北特色小吃' },
            { name: '武汉大学', reason: '中国最美大学之一，樱花盛开时节格外美丽' }
        ]
    },
    {
        name: '天津',
        weights: {美食: 25, 历史: 20, 自然: 15, 都市: 25, 文艺: 20, 冒险: 8, 海滨: 15, 养生: 15},
        tags: ['渤海明珠', '中西合璧', '相声之乡'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Tianjin%20city%20with%20European%20style%20buildings%20and%20Hai%20River&image_size=landscape_16_9',
        attractions: [
            { name: '天津之眼', reason: '世界上唯一建在桥上的摩天轮，可俯瞰天津全景' },
            { name: '五大道', reason: '欧式风情街区，汇集各种风格的小洋楼' },
            { name: '古文化街', reason: '天津的传统文化街区，杨柳青画、泥人张' },
            { name: '海河', reason: '天津的母亲河，两岸风景优美，夜景迷人' }
        ]
    },
    {
        name: '郑州',
        weights: {美食: 25, 历史: 28, 自然: 12, 都市: 25, 文艺: 15, 冒险: 8, 海滨: 0, 养生: 15},
        tags: ['中原腹地', '商都', '交通枢纽'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Zhengzhou%20city%20with%20ancient%20Chinese%20history%20and%20modern%20development&image_size=landscape_16_9',
        attractions: [
            { name: '少林寺', reason: '中国佛教禅宗祖庭，武术发源地，世界著名' },
            { name: '龙门石窟', reason: '世界文化遗产，中国四大石窟之一，雕刻精美' },
            { name: '河南博物院', reason: '汇集了河南几千年的历史文物，了解中原文化' },
            { name: '嵩山', reason: '五岳之一，山势雄伟，文化底蕴深厚' }
        ]
    },
    {
        name: '合肥',
        weights: {美食: 20, 历史: 18, 自然: 18, 都市: 25, 文艺: 18, 冒险: 8, 海滨: 0, 养生: 18},
        tags: ['科教之城', '包公故里', '江淮明珠'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Hefei%20city%20with%20modern%20science%20and%20technology%20park&image_size=landscape_16_9',
        attractions: [
            { name: '三河古镇', reason: '安徽著名的水乡古镇，小桥流水，古色古香' },
            { name: '包公祠', reason: '纪念包拯的祠堂，了解清官文化' },
            { name: '逍遥津公园', reason: '合肥著名的城市公园，历史悠久，风景优美' },
            { name: '安徽博物院', reason: '展示安徽历史文化和艺术珍品' }
        ]
    },
    {
        name: '福州',
        weights: {美食: 25, 历史: 22, 自然: 20, 都市: 22, 文艺: 20, 冒险: 10, 海滨: 22, 养生: 18},
        tags: ['榕城', '闽都文化', '海滨城市'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Fuzhou%20city%20with%20ancient%20banyan%20trees%20and%20coastal%20views&image_size=landscape_16_9',
        attractions: [
            { name: '三坊七巷', reason: '福州历史文化街区，保存完好的明清古建筑' },
            { name: '鼓山', reason: '福州的城市绿肺，登山远眺，风景优美' },
            { name: '西湖公园', reason: '福州的城市公园，湖光山色，四季皆宜' },
            { name: '马尾港', reason: '中国近代海军的发源地，历史意义重大' }
        ]
    },
    {
        name: '南宁',
        weights: {美食: 28, 历史: 15, 自然: 25, 都市: 22, 文艺: 18, 冒险: 12, 海滨: 15, 养生: 22},
        tags: ['绿城', '壮乡风情', '亚热带'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Nanning%20city%20with%20tropical%20plants%20and%20Zhuang%20ethnic%20culture&image_size=landscape_16_9',
        attractions: [
            { name: '青秀山', reason: '南宁的城市绿肺，青山绿水，风景优美' },
            { name: '南湖公园', reason: '南宁的城市公园，湖光山色，夜景迷人' },
            { name: '广西民族博物馆', reason: '了解广西各民族的文化和历史' },
            { name: '中山路美食街', reason: '南宁著名的美食街区，汇集各种广西特色小吃' }
        ]
    },
    {
        name: '珠海',
        weights: {美食: 22, 历史: 8, 自然: 22, 都市: 25, 文艺: 22, 冒险: 10, 海滨: 30, 养生: 22},
        tags: ['浪漫之城', '海滨花园', '宜居城市'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Zhuhai%20coastal%20city%20with%20beautiful%20beaches%20and%20modern%20buildings&image_size=landscape_16_9',
        attractions: [
            { name: '情侣路', reason: '珠海的标志性景点，沿海而建，适合情侣漫步' },
            { name: '珠海长隆海洋王国', reason: '大型海洋主题乐园，适合亲子游' },
            { name: '圆明新园', reason: '仿照北京圆明园建造的主题公园' },
            { name: '外伶仃岛', reason: '珠海著名的海岛，海水清澈，适合度假' }
        ]
    },
    {
        name: '宁波',
        weights: {美食: 25, 历史: 22, 自然: 20, 都市: 22, 文艺: 20, 冒险: 10, 海滨: 22, 养生: 18},
        tags: ['甬城', '港口城市', '书香门第'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ningbo%20city%20with%20port%20and%20traditional%20Chinese%20architecture&image_size=landscape_16_9',
        attractions: [
            { name: '天一阁', reason: '中国现存最早的私家藏书楼，文化底蕴深厚' },
            { name: '老外滩', reason: '宁波的历史街区，欧式建筑，夜景迷人' },
            { name: '东钱湖', reason: '浙江最大的天然淡水湖，风景优美' },
            { name: '溪口', reason: '蒋介石的故乡，山水秀丽，历史意义重大' }
        ]
    },
    {
        name: '无锡',
        weights: {美食: 22, 历史: 22, 自然: 22, 都市: 22, 文艺: 22, 冒险: 8, 海滨: 0, 养生: 20},
        tags: ['太湖明珠', '鱼米之乡', '工商名城'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wuxi%20city%20with%20Taihu%20Lake%20and%20traditional%20gardens&image_size=landscape_16_9',
        attractions: [
            { name: '太湖鼋头渚', reason: '太湖最美的地方，樱花盛开时节格外美丽' },
            { name: '灵山胜境', reason: '大型佛教文化景区，88米高的灵山大佛' },
            { name: '惠山古镇', reason: '无锡历史文化街区，祠堂众多，文化底蕴深厚' },
            { name: '蠡湖', reason: '太湖的一部分，风景优美，适合休闲散步' }
        ]
    },
    {
        name: '济南',
        weights: {美食: 22, 历史: 25, 自然: 22, 都市: 20, 文艺: 18, 冒险: 8, 海滨: 0, 养生: 20},
        tags: ['泉城', '泉水之都', '齐鲁文化'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Jinan%20city%20with%20famous%20springs%20and%20traditional%20pavilions&image_size=landscape_16_9',
        attractions: [
            { name: '趵突泉', reason: '济南七十二名泉之首，泉水喷涌，景色壮观' },
            { name: '大明湖', reason: '济南的城市湖泊，"四面荷花三面柳"，风景优美' },
            { name: '千佛山', reason: '济南的城市名山，佛教文化圣地，可俯瞰全城' },
            { name: '芙蓉街', reason: '济南著名的美食街区，汇集各种山东特色小吃' }
        ]
    },
    {
        name: '沈阳',
        weights: {美食: 25, 历史: 25, 自然: 15, 都市: 25, 文艺: 18, 冒险: 10, 海滨: 0, 养生: 15},
        tags: ['盛京', '东北重镇', '工业之都'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Shenyang%20city%20with%20imperial%20palace%20and%20northeastern%20architecture&image_size=landscape_16_9',
        attractions: [
            { name: '沈阳故宫', reason: '中国现存第二大的古代宫殿建筑群，满族风格' },
            { name: '张氏帅府', reason: '张作霖和张学良的府邸，历史意义重大' },
            { name: '北陵公园', reason: '清太宗皇太极的陵墓，风景优美' },
            { name: '棋盘山', reason: '沈阳的城市绿肺，适合登山和滑雪' }
        ]
    },
    {
        name: '大连',
        weights: {美食: 25, 历史: 15, 自然: 22, 都市: 25, 文艺: 20, 冒险: 12, 海滨: 30, 养生: 18},
        tags: ['浪漫之都', '海滨城市', '足球之城'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dalian%20coastal%20city%20with%20beautiful%20beaches%20and%20Russian%20architecture&image_size=landscape_16_9',
        attractions: [
            { name: '星海广场', reason: '亚洲最大的城市广场，风景优美，适合散步' },
            { name: '金石滩', reason: '国家地质公园，奇特的岩石地貌，海滩优美' },
            { name: '老虎滩海洋公园', reason: '大型海洋主题公园，适合亲子游' },
            { name: '旅顺', reason: '历史名城，甲午战争和日俄战争的重要战场' }
        ]
    },
    {
        name: '哈尔滨',
        weights: {美食: 28, 历史: 20, 自然: 22, 都市: 25, 文艺: 20, 冒险: 18, 海滨: 0, 养生: 12},
        tags: ['冰城', '东方莫斯科', '冰雪之都'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Harbin%20city%20with%20ice%20sculptures%20and%20Russian%20style%20buildings&image_size=landscape_16_9',
        attractions: [
            { name: '中央大街', reason: '哈尔滨的标志性街道，欧式建筑，美食众多' },
            { name: '冰雪大世界', reason: '世界上最大的冰雪主题乐园，冰雕雪雕壮观' },
            { name: '圣索菲亚教堂', reason: '远东地区最大的东正教教堂，建筑精美' },
            { name: '太阳岛', reason: '哈尔滨的城市绿肺，夏季避暑，冬季雪雕' }
        ]
    },
    {
        name: '长春',
        weights: {美食: 22, 历史: 20, 自然: 22, 都市: 22, 文艺: 18, 冒险: 12, 海滨: 0, 养生: 18},
        tags: ['北国春城', '汽车城', '电影城'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Changchun%20city%20with%20automobile%20industry%20and%20winter%20snow&image_size=landscape_16_9',
        attractions: [
            { name: '伪满皇宫', reason: '溥仪的伪满洲国皇宫，历史意义重大' },
            { name: '长影世纪城', reason: '中国第一个电影主题公园，娱乐性强' },
            { name: '净月潭', reason: '长春的城市绿肺，森林覆盖率高，适合休闲' },
            { name: '南湖公园', reason: '长春最大的城市公园，风景优美' }
        ]
    },
    {
        name: '太原',
        weights: {美食: 25, 历史: 28, 自然: 18, 都市: 20, 文艺: 15, 冒险: 10, 海滨: 0, 养生: 15},
        tags: ['龙城', '晋商故里', '面食之都'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Taiyuan%20city%20with%20ancient%20Chinese%20architecture%20and%20mountain%20views&image_size=landscape_16_9',
        attractions: [
            { name: '晋祠', reason: '中国现存最早的皇家祭祀园林，历史悠久' },
            { name: '双塔寺', reason: '太原的标志性建筑，明代古塔' },
            { name: '柳巷', reason: '太原著名的商业街，美食购物一应俱全' },
            { name: '蒙山大佛', reason: '世界上最早的大型石刻佛像之一' }
        ]
    },
    {
        name: '呼和浩特',
        weights: {美食: 25, 历史: 22, 自然: 25, 都市: 20, 文艺: 18, 冒险: 18, 海滨: 0, 养生: 15},
        tags: ['青城', '草原明珠', '蒙古族风情'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Hohhot%20city%20with%20grassland%20and%20Mongolian%20culture&image_size=landscape_16_9',
        attractions: [
            { name: '大召寺', reason: '内蒙古著名的藏传佛教寺院，历史悠久' },
            { name: '昭君博物院', reason: '纪念王昭君的博物馆，了解汉匈和亲历史' },
            { name: '希拉穆仁草原', reason: '距离呼和浩特最近的草原，体验蒙古族风情' },
            { name: '塞上老街', reason: '呼和浩特的历史街区，汇集各种特色小吃和手工艺品' }
        ]
    },
    {
        name: '兰州',
        weights: {美食: 28, 历史: 22, 自然: 22, 都市: 22, 文艺: 18, 冒险: 15, 海滨: 0, 养生: 15},
        tags: ['黄河之都', '丝路重镇', '牛肉面'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lanzhou%20city%20with%20Yellow%20River%20and%20Gansu%20landscape&image_size=landscape_16_9',
        attractions: [
            { name: '黄河铁桥', reason: '兰州的标志性建筑，百年历史，横跨黄河' },
            { name: '白塔山', reason: '兰州的城市名山，可俯瞰黄河和兰州城' },
            { name: '中山桥', reason: '黄河上的第一座铁桥，历史意义重大' },
            { name: '甘肃省博物馆', reason: '汇集了甘肃几千年的历史文物，包括马踏飞燕' }
        ]
    },
    {
        name: '西宁',
        weights: {美食: 22, 历史: 20, 自然: 28, 都市: 18, 文艺: 18, 冒险: 22, 海滨: 0, 养生: 20},
        tags: ['夏都', '青藏高原门户', '塔尔寺'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xining%20city%20with%20Qinghai%20Lake%20and%20Tibetan%20culture&image_size=landscape_16_9',
        attractions: [
            { name: '塔尔寺', reason: '藏传佛教格鲁派六大寺院之一，酥油花、壁画、堆绣被誉为"艺术三绝"' },
            { name: '青海湖', reason: '中国最大的内陆湖，湖水湛蓝，油菜花盛开时格外美丽' },
            { name: '东关清真大寺', reason: '西宁著名的清真寺，建筑精美' },
            { name: '日月山', reason: '青海东部的重要地理分界线，历史意义重大' }
        ]
    },
    {
        name: '乌鲁木齐',
        weights: {美食: 28, 历史: 22, 自然: 30, 都市: 25, 文艺: 18, 冒险: 25, 海滨: 0, 养生: 12},
        tags: ['亚心之都', '西域风情', '多元文化'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Urumqi%20city%20with%20Central%20Asian%20culture%20and%20Tian%20Shan%20mountains&image_size=landscape_16_9',
        attractions: [
            { name: '天山天池', reason: '天山山脉中的高山湖泊，风景秀丽，宛如仙境' },
            { name: '大巴扎', reason: '世界上最大的巴扎之一，汇集各种新疆特色商品和美食' },
            { name: '红山公园', reason: '乌鲁木齐的城市公园，可俯瞰全城' },
            { name: '国际大巴扎', reason: '新疆国际大巴扎，充满西域风情' }
        ]
    },
    {
        name: '贵阳',
        weights: {美食: 28, 历史: 18, 自然: 28, 都市: 20, 文艺: 18, 冒险: 15, 海滨: 0, 养生: 25},
        tags: ['林城', '避暑之都', '多彩贵州'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guiyang%20city%20with%20karst%20landscape&image_size=landscape_16_9',
        attractions: [
            { name: '黔灵山公园', reason: '贵阳的城市绿肺，山上有猕猴，可俯瞰全城' },
            { name: '甲秀楼', reason: '贵阳的标志性建筑，南明河畔，夜景迷人' },
            { name: '青岩古镇', reason: '贵州四大古镇之一，保存完好，美食众多' },
            { name: '天河潭', reason: '贵州山水的缩影，溶洞、瀑布、湖泊一应俱全' }
        ]
    },
    {
        name: '洛阳',
        weights: {美食: 24, 历史: 35, 自然: 18, 都市: 18, 文艺: 20, 冒险: 8, 海滨: 0, 养生: 15},
        tags: ['千年帝都', '牡丹花城', '河洛文化'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Luoyang%20Longmen%20Grottoes%20with%20ancient%20Buddhist%20stone%20carvings&image_size=landscape_16_9',
        attractions: [
            { name: '龙门石窟', reason: '世界文化遗产，中国石刻艺术的巅峰，卢舍那大佛庄严慈悲' },
            { name: '白马寺', reason: '中国第一古刹，佛教传入中国后兴建的第一座官办寺院' },
            { name: '洛邑古城', reason: '古色古香的文化街区，夜景与汉服相映，恍如穿越' },
            { name: '龙潭大峡谷', reason: '红岩绝壁与飞瀑深潭，地质奇观令人震撼' }
        ]
    },
    {
        name: '泉州',
        weights: {美食: 26, 历史: 30, 自然: 15, 都市: 18, 文艺: 26, 冒险: 8, 海滨: 22, 养生: 18},
        tags: ['海丝起点', '半城烟火半城仙', '世遗古城'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Quanzhou%20ancient%20maritime%20silk%20road%20temple%20with%20red%20brick%20architecture&image_size=landscape_16_9',
        attractions: [
            { name: '开元寺', reason: '千年古刹，东西双塔巍峨，见证泉州海丝繁华' },
            { name: '西街', reason: '泉州最古老的街区，红砖古厝与市井烟火交织' },
            { name: '崇武古城', reason: '中国现存最完整的花岗岩滨海石城，惠安女风情浓郁' },
            { name: '清源山', reason: '老君岩造像千年慈眉善目，登山可俯瞰古城全景' }
        ]
    },
    {
        name: '敦煌',
        weights: {美食: 18, 历史: 32, 自然: 30, 都市: 8, 文艺: 22, 冒险: 25, 海滨: 0, 养生: 12},
        tags: ['丝路明珠', '大漠孤烟', '莫高窟'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dunhuang%20Mogao%20caves%20and%20desert%20sand%20dunes%20with%20camels%20at%20sunset&image_size=landscape_16_9',
        attractions: [
            { name: '莫高窟', reason: '世界最大的佛教艺术宝库，千年壁画彩塑震撼人心' },
            { name: '鸣沙山月牙泉', reason: '沙漠中的一泓清泉千年不涸，骑骆驼看大漠日落' },
            { name: '玉门关', reason: '"春风不度玉门关"，苍茫戈壁中的汉代雄关遗址' },
            { name: '雅丹魔鬼城', reason: '风蚀形成的奇特地貌群，日落时分如梦如幻' }
        ]
    },
    {
        name: '香格里拉',
        weights: {美食: 15, 历史: 18, 自然: 35, 都市: 5, 文艺: 22, 冒险: 28, 海滨: 0, 养生: 28},
        tags: ['雪域秘境', '世外桃源', '藏地风情'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Shangri-La%20Tibetan%20plateau%20with%20snow%20mountains%20temples%20and%20meadows&image_size=landscape_16_9',
        attractions: [
            { name: '普达措国家公园', reason: '原始森林、高山草甸与湖泊，纯净得像人间天堂' },
            { name: '松赞林寺', reason: '云南最大的藏传佛教寺院，被誉为"小布达拉宫"' },
            { name: '梅里雪山', reason: '藏区八大神山之首，日照金山是一生难忘的景象' },
            { name: '独克宗古城', reason: '茶马古道上的月光城，转动世界最大的转经筒' }
        ]
    },
    {
        name: '威海',
        weights: {美食: 22, 历史: 15, 自然: 24, 都市: 18, 文艺: 20, 冒险: 10, 海滨: 33, 养生: 28},
        tags: ['宜居海滨', '碧海蓝天', '慢生活'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Weihai%20coastal%20city%20with%20clean%20beaches%20blue%20sky%20and%20seaside%20road&image_size=landscape_16_9',
        attractions: [
            { name: '刘公岛', reason: '甲午海战故地，海岛风光与历史记忆交织' },
            { name: '幸福门', reason: '威海地标，海边的巨型门形建筑，日出绝美' },
            { name: '那香海', reason: '绵长细腻的金色沙滩，海水清澈适合度假' },
            { name: '华夏城', reason: '生态修复的山体景区，展现胶东民俗文化' }
        ]
    },
    {
        name: '扬州',
        weights: {美食: 26, 历史: 26, 自然: 22, 都市: 18, 文艺: 30, 冒险: 5, 海滨: 0, 养生: 26},
        tags: ['淮左名都', '烟花三月', '园林诗意'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Yangzhou%20Slender%20West%20Lake%20with%20classical%20gardens%20and%20willows%20in%20spring&image_size=landscape_16_9',
        attractions: [
            { name: '瘦西湖', reason: '"天下西湖，二十有六，唯扬州瘦西湖最秀"，园林湖景绝美' },
            { name: '个园', reason: '以四季假山闻名的清代盐商园林，移步换景' },
            { name: '东关街', reason: '扬州最具代表性的历史老街，早茶美食一条街' },
            { name: '大明寺', reason: '鉴真东渡的起点，栖灵塔登高可览全城' }
        ]
    },
    {
        name: '绍兴',
        weights: {美食: 24, 历史: 28, 自然: 20, 都市: 15, 文艺: 30, 冒险: 5, 海滨: 0, 养生: 22},
        tags: ['水乡古城', '名士之乡', '黄酒飘香'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Shaoxing%20water%20town%20with%20black%20awning%20boats%20stone%20bridges%20and%20canals&image_size=landscape_16_9',
        attractions: [
            { name: '鲁迅故里', reason: '走进三味书屋和百草园，重温课本里的绍兴' },
            { name: '沈园', reason: '陆游与唐婉《钗头凤》的凄美故事发生地' },
            { name: '兰亭', reason: '书圣王羲之写下《兰亭序》的地方，曲水流觞' },
            { name: '安昌古镇', reason: '原汁原味的江南水乡，乌篷船与腊味风情' }
        ]
    },
    {
        name: '银川',
        weights: {美食: 24, 历史: 24, 自然: 26, 都市: 18, 文艺: 15, 冒险: 22, 海滨: 0, 养生: 15},
        tags: ['塞上江南', '西夏古都', '大漠黄河'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Yinchuan%20Western%20Xia%20imperial%20tombs%20with%20desert%20and%20Helan%20mountains&image_size=landscape_16_9',
        attractions: [
            { name: '西夏王陵', reason: '"东方金字塔"，神秘西夏王朝的皇家陵墓群' },
            { name: '沙坡头', reason: '沙漠、黄河、绿洲交汇，滑沙与骑骆驼的乐园' },
            { name: '镇北堡影视城', reason: '《大话西游》取景地，苍凉大漠中的电影传奇' },
            { name: '贺兰山岩画', reason: '万年前先民留下的岩刻，解读远古的密码' }
        ]
    },
    {
        name: '秦皇岛',
        weights: {美食: 22, 历史: 20, 自然: 22, 都市: 18, 文艺: 18, 冒险: 12, 海滨: 33, 养生: 22},
        tags: ['避暑胜地', '长城入海', '海滨度假'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Qinhuangdao%20Beidaihe%20beach%20with%20Great%20Wall%20meeting%20the%20sea&image_size=landscape_16_9',
        attractions: [
            { name: '山海关', reason: '"天下第一关"，明长城东端起点，雄关锁钥' },
            { name: '北戴河', reason: '老牌海滨避暑胜地，沙软潮平适合全家出游' },
            { name: '老龙头', reason: '万里长城唯一入海处，长城与大海的壮阔相拥' },
            { name: '阿那亚', reason: '"孤独图书馆"与海边礼堂，文艺青年的朝圣地' }
        ]
    },
    {
        name: '承德',
        weights: {美食: 20, 历史: 30, 自然: 26, 都市: 12, 文艺: 18, 冒险: 15, 海滨: 0, 养生: 25},
        tags: ['皇家避暑', '山庄古韵', '塞外明珠'],
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chengde%20Mountain%20Resort%20imperial%20summer%20palace%20with%20Tibetan%20style%20temples&image_size=landscape_16_9',
        attractions: [
            { name: '避暑山庄', reason: '中国现存最大的皇家园林，清帝夏日理政的行宫' },
            { name: '普陀宗乘之庙', reason: '仿布达拉宫而建的"小布达拉宫"，气势恢宏' },
            { name: '外八庙', reason: '汉藏建筑艺术融合的皇家寺庙群，世界文化遗产' },
            { name: '金山岭长城', reason: '公认最美的长城段之一，敌楼密集、视野辽阔' }
        ]
    }
];

let currentQuestionIndex = 0;
// 记录每道题选择的选项下标（-1 表示还没答），支持"上一题"回看修改
let userAnswers = [];
let userScores = {美食: 0, 历史: 0, 自然: 0, 都市: 0, 文艺: 0, 冒险: 0, 海滨: 0, 养生: 0};

const welcomePage = document.getElementById('welcome-page');
const quizPage = document.getElementById('quiz-page');
const resultPage = document.getElementById('result-page');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const prevBtn = document.getElementById('prev-btn');
const progressFill = document.getElementById('progress-fill');
const currentQuestionEl = document.getElementById('current-question');
const totalQuestionsEl = document.getElementById('total-questions');
const questionTextEl = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

totalQuestionsEl.textContent = QUESTIONS.length;

startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', restartQuiz);
prevBtn.addEventListener('click', goToPrevQuestion);

function startQuiz() {
    welcomePage.classList.remove('active');
    quizPage.classList.add('active');
    currentQuestionIndex = 0;
    userAnswers = new Array(QUESTIONS.length).fill(-1);
    showQuestion();
}

function restartQuiz() {
    resultPage.classList.remove('active');
    welcomePage.classList.add('active');
}

function showQuestion() {
    const question = QUESTIONS[currentQuestionIndex];
    currentQuestionEl.textContent = currentQuestionIndex + 1;
    questionTextEl.textContent = question.text;

    const progress = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100;
    progressFill.style.width = `${progress}%`;

    // 第一题时隐藏"上一题"按钮
    prevBtn.disabled = currentQuestionIndex === 0;

    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        // 如果这道题之前答过，高亮当时的选择
        if (userAnswers[currentQuestionIndex] === index) {
            optionBtn.classList.add('selected');
        }
        optionBtn.innerHTML = `
            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
            <span>${option.text}</span>
        `;
        optionBtn.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionBtn);
    });
}

function selectOption(index) {
    userAnswers[currentQuestionIndex] = index;

    if (currentQuestionIndex < QUESTIONS.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        showResult();
    }
}

function goToPrevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
    }
}

function showResult() {
    quizPage.classList.remove('active');
    resultPage.classList.add('active');

    // 根据每道题的最终选择，统一累加各维度得分
    userScores = {美食: 0, 历史: 0, 自然: 0, 都市: 0, 文艺: 0, 冒险: 0, 海滨: 0, 养生: 0};
    QUESTIONS.forEach((question, qIdx) => {
        const chosen = userAnswers[qIdx];
        if (chosen < 0) return;
        const scores = question.options[chosen].scores;
        for (const dim of DIMENSIONS) {
            userScores[dim] += scores[dim] || 0;
        }
    });

    const personalityTags = document.getElementById('personality-tags');
    personalityTags.innerHTML = '';
    
    const sortedDims = DIMENSIONS.slice().sort((a, b) => userScores[b] - userScores[a]);
    const topDims = sortedDims.slice(0, 3);
    
    topDims.forEach(dim => {
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = getDimensionLabel(dim);
        personalityTags.appendChild(tag);
    });
    
    drawRadarChart();
    recommendCity();
}

function getDimensionLabel(dim) {
    const labels = {
        美食: '美食探索家',
        历史: '历史探秘者',
        自然: '自然爱好者',
        都市: '都市达人',
        文艺: '文艺青年',
        冒险: '冒险探险家',
        海滨: '海滨度假者',
        养生: '养生达人'
    };
    return labels[dim] || dim;
}

function drawRadarChart() {
    const svg = document.querySelector('#radar-chart svg');
    svg.innerHTML = '';
    
    const centerX = 200;
    const centerY = 200;
    const radius = 150;
    const numDims = DIMENSIONS.length;
    const angleStep = (Math.PI * 2) / numDims;
    
    for (let level = 5; level >= 1; level--) {
        const levelRadius = (radius / 5) * level;
        const points = [];
        for (let i = 0; i < numDims; i++) {
            const angle = i * angleStep - Math.PI / 2;
            const x = centerX + levelRadius * Math.cos(angle);
            const y = centerY + levelRadius * Math.sin(angle);
            points.push(`${x},${y}`);
        }
        const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
        polygon.setAttribute('points', points.join(' '));
        polygon.setAttribute('fill', 'none');
        polygon.setAttribute('stroke', '#e9ecef');
        polygon.setAttribute('stroke-width', '1');
        svg.appendChild(polygon);
    }
    
    for (let i = 0; i < numDims; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', centerX);
        line.setAttribute('y1', centerY);
        line.setAttribute('x2', x);
        line.setAttribute('y2', y);
        line.setAttribute('stroke', '#e9ecef');
        line.setAttribute('stroke-width', '1');
        svg.appendChild(line);
        
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', x);
        text.setAttribute('y', y);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'middle');
        text.setAttribute('font-size', '12');
        text.setAttribute('fill', '#666');
        text.textContent = DIMENSIONS[i];
        svg.appendChild(text);
    }
    
    const maxScore = Math.max(...Object.values(userScores));
    const dataPoints = [];
    
    for (let i = 0; i < numDims; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const score = userScores[DIMENSIONS[i]];
        const value = maxScore > 0 ? (score / maxScore) * radius : 0;
        const x = centerX + value * Math.cos(angle);
        const y = centerY + value * Math.sin(angle);
        dataPoints.push(`${x},${y}`);
    }
    
    const dataPolygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    dataPolygon.setAttribute('points', dataPoints.join(' '));
    dataPolygon.setAttribute('fill', 'rgba(102, 126, 234, 0.3)');
    dataPolygon.setAttribute('stroke', '#667eea');
    dataPolygon.setAttribute('stroke-width', '2');
    svg.appendChild(dataPolygon);
    
    for (let i = 0; i < numDims; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const score = userScores[DIMENSIONS[i]];
        const value = maxScore > 0 ? (score / maxScore) * radius : 0;
        const x = centerX + value * Math.cos(angle);
        const y = centerY + value * Math.sin(angle);
        
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', x);
        circle.setAttribute('cy', y);
        circle.setAttribute('r', '5');
        circle.setAttribute('fill', '#667eea');
        svg.appendChild(circle);
    }
}

// 计算两个维度向量的余弦相似度：只关心"偏好的形状/规律"，不受绝对分值大小影响
function cosineSimilarity(vecA, vecB) {
    let dot = 0, normA = 0, normB = 0;
    for (const dim of DIMENSIONS) {
        const a = vecA[dim] || 0;
        const b = vecB[dim] || 0;
        dot += a * b;
        normA += a * a;
        normB += b * b;
    }
    if (normA === 0 || normB === 0) return 0;
    return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

// 综合匹配分：余弦相似度（偏好形状）为主 + 用户最看重维度上的加成
function matchScore(userVec, city) {
    const sim = cosineSimilarity(userVec, city.weights);

    // 用户排名前 3 的维度，若城市在这些维度上也强，给予额外加成
    const sortedDims = DIMENSIONS.slice().sort((a, b) => userVec[b] - userVec[a]);
    const topDims = sortedDims.slice(0, 3);
    const maxWeight = Math.max(...DIMENSIONS.map(d => city.weights[d]));

    let bonus = 0;
    topDims.forEach((dim, idx) => {
        const rankWeight = [0.5, 0.3, 0.2][idx];      // 第一偏好权重最高
        const cityStrength = maxWeight > 0 ? city.weights[dim] / maxWeight : 0;
        bonus += rankWeight * cityStrength;
    });

    // 相似度占 70%，重点维度加成占 30%
    return sim * 0.7 + bonus * 0.3;
}

function recommendCity() {
    // 为每座城市打分并排序
    const ranked = CITIES
        .map(city => ({ city, score: matchScore(userScores, city) }))
        .sort((a, b) => b.score - a.score);

    const bestCity = ranked[0].city;

    const recommendedCityEl = document.getElementById('recommended-city');
    const matchScoreEl = document.getElementById('match-score');
    const cityTagsEl = document.getElementById('city-tags');
    const attractionsListEl = document.getElementById('attractions-list');

    recommendedCityEl.textContent = bestCity.name;

    // 匹配度：把余弦相似度映射为百分比展示
    const matchPercent = Math.round(cosineSimilarity(userScores, bestCity.weights) * 100);
    matchScoreEl.textContent = `匹配度 ${matchPercent}%`;

    renderMatchReason(bestCity);
    renderSimilarCities(bestCity, ranked);

    cityTagsEl.innerHTML = '';
    bestCity.tags.forEach(tag => {
        const cityTag = document.createElement('span');
        cityTag.className = 'city-tag';
        cityTag.textContent = tag;
        cityTagsEl.appendChild(cityTag);
    });
    
    attractionsListEl.innerHTML = '';
    const icons = ['🏞️', '🕌', '🌉', '🏠', '🎡'];
    bestCity.attractions.forEach((attraction, index) => {
        const item = document.createElement('div');
        item.className = 'attraction-item';
        item.innerHTML = `
            <span class="attraction-icon">${icons[index % icons.length]}</span>
            <div class="attraction-info">
                <div class="attraction-name">${attraction.name}</div>
                <div class="attraction-reason">${attraction.reason}</div>
            </div>
        `;
        attractionsListEl.appendChild(item);
    });
}

// 根据用户最突出的偏好维度，生成一段"为什么推荐这座城市"的解释
function renderMatchReason(city) {
    const reasonEl = document.getElementById('match-reason');

    // 用户前 3 偏好维度中，城市同样擅长（权重较高）的维度，才是真正的匹配点
    const sortedDims = DIMENSIONS.slice().sort((a, b) => userScores[b] - userScores[a]);
    const topUserDims = sortedDims.slice(0, 3).filter(dim => userScores[dim] > 0);
    const matchedDims = topUserDims.filter(dim => city.weights[dim] >= 20);

    const dimPhrases = {
        美食: '对"吃"格外执着',
        历史: '偏爱有历史厚度的地方',
        自然: '向往山水自然',
        都市: '享受都市的繁华与便利',
        文艺: '追求文艺与格调',
        冒险: '渴望探险与新鲜刺激',
        海滨: '钟情海滨与阳光沙滩',
        养生: '想要松弛的慢生活'
    };

    const traits = (matchedDims.length ? matchedDims : topUserDims)
        .map(dim => dimPhrases[dim]).join('、');

    reasonEl.textContent =
        `从你的答案看，你${traits}。${city.name}正好在这几点上拿手，` +
        `它的「${city.tags.join('、')}」气质和你的旅行偏好高度合拍，所以把它排在了第一位。`;
}

// 推荐 2-3 座与首选城市"气质相近"、同时也契合用户的城市
function renderSimilarCities(bestCity, ranked) {
    const similarListEl = document.getElementById('similar-list');
    similarListEl.innerHTML = '';

    // 在其余城市里，按"与首选城市的相似度"重新排序，取前 3
    const similar = ranked
        .filter(item => item.city.name !== bestCity.name)
        .map(item => ({
            city: item.city,
            sim: cosineSimilarity(bestCity.weights, item.city.weights),
            userScore: item.score
        }))
        // 相似度为主、用户匹配分为辅，综合排序
        .sort((a, b) => (b.sim * 0.7 + b.userScore * 0.3) - (a.sim * 0.7 + a.userScore * 0.3))
        .slice(0, 3);

    const ranks = ['🥈', '🥉', '🏅'];
    similar.forEach((item, idx) => {
        const div = document.createElement('div');
        div.className = 'similar-item';
        div.innerHTML = `
            <span class="similar-rank">${ranks[idx]}</span>
            <div class="similar-info">
                <div class="similar-name">${item.city.name}<span class="similar-tags">${item.city.tags.join(' · ')}</span></div>
                <div class="similar-desc">和${bestCity.name}气质相近，${item.city.attractions[0].name}等地同样值得一去。</div>
            </div>
        `;
        similarListEl.appendChild(div);
    });
}