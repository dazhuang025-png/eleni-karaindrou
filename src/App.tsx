import { useMemo, useState } from 'react'
import { albums, eternityTracks, type Album } from './data'
import { trackGuides, type TrackGuide } from './trackGuides'
import { featuredInterviews, interviewInventory } from './interviews'

const themes = [
  { name: '流亡', text: '离开故土的人，行李里总带着一首旧歌。她的旋律常常从远处来，像隔着海听见的呼唤。', works: '尤利西斯的凝视 · 离散挽歌 · 众鸟' },
  { name: '海', text: '海在她音乐里不是风景，是边界，也是归途。长音如潮汐，主题在雾里浮现又退去。', works: '塞瑟岛之旅 · 永恒与一日 · 时光之尘' },
  { name: '母亲', text: '摇篮曲与挽歌常常是同一首歌的两面。她写母亲，也写所有等待的人。', works: '哭泣的草原 · 美狄亚 · 特洛伊女人' },
  { name: '边界', text: '国界、河界、生死之界。她的音乐总停在门槛上，不急着跨过去。', works: '鹳鸟踟蹰 · 尤利西斯的凝视 · 大卫' },
  { name: '挽歌', text: '哀悼而不绝望。主题一次次回来，每次都轻一点，像学会了与失去共处。', works: '离散挽歌 · 雅典音乐会 · 永恒与一日' },
]
const instruments = [
  { name: '桑图里', en: 'Santouri', text: '希腊扬琴，琴槌敲击琴弦，音色如水滴落在石板上，是她最具辨识度的声音之一。', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Greek_Santur.jpg/960px-Greek_Santur.jpg', credit: 'Strange Traveler · CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Greek_Santur.jpg' },
  { name: '里拉琴', en: 'Constantinople Lyra', text: '弓弦乐器，音色苍凉亲近，像老人在低声讲述家族往事。', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Cretan_lyre.jpg/960px-Cretan_lyre.jpg', credit: 'Joan · CC BY 3.0', source: 'https://commons.wikimedia.org/wiki/File:Cretan_lyre.jpg' },
  { name: '内伊笛', en: 'Ney', text: '芦苇长笛，气息声与乐音交织，吹出的是风穿过废墟的声音。', img: 'https://upload.wikimedia.org/wikipedia/commons/7/71/KizNey.jpg', credit: 'Nerval · CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:KizNey.jpg' },
  { name: '卡农琴', en: 'Kanonaki', text: '梯形拨弦琴，细密的拨奏如织布，把旋律织进持续音里。', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Q%C4%81n%C5%ABn_-_MET_89.4.330.jpg/960px-Q%C4%81n%C5%ABn_-_MET_89.4.330.jpg', credit: '大都会艺术博物馆 · CC0', source: 'https://commons.wikimedia.org/wiki/File:Q%C4%81n%C5%ABn_-_MET_89.4.330.jpg' },
  { name: '单簧管', en: 'Clarinet', text: '在她手里不是炫技乐器，而是人声的替身，叹息、踟蹰、欲言又止。', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Instrument_-_clarinet_02.jpg/960px-Instrument_-_clarinet_02.jpg', credit: 'Horst J. Meuter · CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Instrument_-_clarinet_02.jpg' },
  { name: '双簧管', en: 'Oboe', text: '长期合作者克里斯托普洛斯的双簧管，清亮而忧伤，常领起主题。', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/M%C3%B6nnig%2C_Oboe_Modell_155_Albrecht_Mayer.jpg/960px-M%C3%B6nnig%2C_Oboe_Modell_155_Albrecht_Mayer.jpg', credit: 'Gebrüder Mönnig · CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:M%C3%B6nnig,_Oboe_Modell_155_Albrecht_Mayer.jpg' },
  { name: '手风琴', en: 'Accordion', text: '呼吸感的和声垫底，像港口酒馆里远远传来的伴奏。', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Charron_Freres_Accordion.jpg/960px-Charron_Freres_Accordion.jpg', credit: 'Uberprutser · CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Charron_Freres_Accordion.jpg' },
  { name: '中提琴', en: 'Viola', text: '卡什卡希安的中提琴走进她的世界，琴声像一个人在雾里寻找失落的影像。', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/A_viola_in_its_case.jpg/960px-A_viola_in_its_case.jpg', credit: 'Zeta Puppis · CC0', source: 'https://commons.wikimedia.org/wiki/File:A_viola_in_its_case.jpg' },
  { name: '萨克斯', en: 'Saxophone', text: '加巴雷克的萨克斯先后走进她的世界，爵士的呼吸也为挽歌让路。', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Saksofon_altowy_Serie_III_GP_firmy_Selmer.jpg/960px-Saksofon_altowy_Serie_III_GP_firmy_Selmer.jpg', credit: 'muzyczny.pl · CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Saksofon_altowy_Serie_III_GP_firmy_Selmer.jpg' },
]
const films = ['塞瑟岛之旅（1984）','养蜂人（1986）','雾中风景（1988）','鹳鸟踟蹰（1991）','尤利西斯的凝视（1995）','永恒与一日（1998）','哭泣的草原（2004）','时光之尘（2008）']

function Cover({ album, large }: { album: Album; large?: boolean }) {
  const [err, setErr] = useState(false)
  if (!album.coverUrl || err) return <div className={`cover fallback ${large ? 'large' : ''}`}><span>{album.titleZh}</span><small>{album.title}</small></div>
  return <img className={`cover ${large ? 'large' : ''}`} src={album.coverUrl} alt={`${album.titleZh} 专辑封面`} loading="lazy" onError={() => setErr(true)} />
}

function InstrumentCard({ x }: { x: typeof instruments[number] }) {
  const [err, setErr] = useState(false)
  return <article>
    {!err && <figure className="instrumentPhoto"><img src={x.img} alt={x.name} loading="lazy" onError={() => setErr(true)} /><figcaption><a href={x.source} target="_blank" rel="noreferrer">图片：{x.credit} · Wikimedia Commons</a></figcaption></figure>}
    <strong>{x.name}</strong><small>{x.en}</small><p>{x.text}</p>
  </article>
}

export default function App() {
  const [selected, setSelected] = useState<Album>(albums.find(a => a.id.includes('eternity')) || albums[0])
  const [query, setQuery] = useState('')
  const [openTrack, setOpenTrack] = useState<number | null>(0)
  const filtered = useMemo(() => albums.filter(a => !query || `${a.title} ${a.titleZh} ${a.year} ${a.tracks.join(' ')}`.toLowerCase().includes(query.toLowerCase())), [query])
  const guides: TrackGuide[] = selected.id === 'eternity-and-a-day'
    ? eternityTracks.map(t => ({ title: t.title, titleZh: t.titleZh, duration: t.duration, instruments: t.instruments, guideZh: t.guideZh, contextZh: t.filmZh, listenUrl: t.listenUrl }))
    : (trackGuides[selected.id] || [])
  const selectAlbum = (a: Album) => { setSelected(a); setOpenTrack(0); requestAnimationFrame(() => document.getElementById('album-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' })) }
  const goEternity = (e: React.MouseEvent) => { e.preventDefault(); const a = albums.find(x => x.id === 'eternity-and-a-day'); if (a) selectAlbum(a) }
  return <div>
    <header className="topbar">
      <a className="brand" href="#top">艾莲妮·卡兰德若</a>
      <nav><a href="#her">她</a><a href="#albums">专辑</a><a href="#albums" onClick={goEternity}>永恒与一日</a><a href="#language">音乐语言</a><a href="#interviews">访谈</a><a href="#friendship">友谊</a></nav>
    </header>
    <main id="top">
      <section className="hero">
        <p className="eyebrow">ELENI KARAINDROU · ΕΛΕΝΗ ΚΑΡΑΪΝΔΡΟΥ</p>
        <h1>雾、海，与<br/>回不去的故乡</h1>
        <p className="subtitle">艾莲妮·卡兰德若中文音乐档案 · 12张核心专辑 · 239首曲目</p>
        <p className="lead">她的音乐离开电影依然完整。这里以作曲家本人为中心，逐张专辑听她的主题如何诞生、变奏，又如何一次次回到流亡、海与母亲。</p>
        <div className="heroLinks"><a href="#albums" onClick={goEternity}>从《永恒与一日》听起</a><a href="#albums">浏览全部专辑</a></div>
      </section>

      <section id="her" className="section two">
        <div><p className="eyebrow">她这个人</p><h2>从山村到巴黎，<br/>再回到希腊</h2></div>
        <div className="prose">
          <p>1939年，艾莲妮·卡兰德若生于希腊中部山村泰希奥。幼年迁居雅典，在希腊音乐学院学钢琴与乐理，大学读历史与考古——这两种训练后来一直在她的音乐里相遇：一边是严谨的作曲，一边是对土地与往事的记忆。</p>
          <p>1967至1974年军政府时期，她居于巴黎，学习民族音乐学与配器，也与爵士乐手即兴。流亡不是她作品的题材装饰，而是亲身经历。回希腊后，她创办传统乐器实验室，在国家广播电台主持民族音乐学节目，把散落在民间乐器里的声音重新带回当代音乐。</p>
          <p>她常说自己多凭直觉作曲。桑图里、里拉琴、内伊笛与弦乐团、单簧管、双簧管并置，慢板、留白、主题变奏——听众记住的往往不是一句旋律，而是旋律周围的雾气。2021年，她获世界原声音乐奖终身成就奖。</p>
          <div className="facts"><span>1939 生于泰希奥</span><span>巴黎 · 民族音乐学</span><span>传统乐器实验室</span><span>2021 终身成就奖</span></div>
        </div>
      </section>

      <section id="albums" className="section">
        <div className="sectionHead"><div><p className="eyebrow">专辑作为作品</p><h2>十二张核心专辑</h2><p>按年代排列。电影与戏剧是这些作品的来处，音乐本身才是主角。</p></div>
        <input aria-label="搜索专辑或曲目" placeholder="搜索专辑、曲目…" value={query} onChange={e => setQuery(e.target.value)} /></div>
        <div className="albumGrid">
          {filtered.map(a => <button key={a.id} className={`albumCard ${selected.id === a.id ? 'active' : ''}`} onClick={() => selectAlbum(a)}>
            <Cover album={a} /><span className="year">{a.year}</span><strong>{a.titleZh}</strong><small>{a.title}</small><em>{a.tracks.length} 首{a.collaboration ? ' · 与安哲罗普洛斯合作' : ''}</em>
          </button>)}
        </div>
        <article id="album-detail" className="albumDetail">
          <Cover album={selected} large />
          <div>
            <p className="eyebrow">{selected.year} · {selected.type}</p>
            <h3>{selected.titleZh}</h3><p className="original">{selected.title}</p>
            <p className="intro">{selected.introZh}</p>
            {selected.appleUrl && <a className="listen" href={selected.appleUrl} target="_blank" rel="noreferrer">在 Apple Music 聆听</a>}
            <div className="eternityList albumTracks">
              {guides.map((t, i) => <article key={`${selected.id}-${i}`} className={openTrack === i ? 'open' : ''}>
                <button onClick={() => setOpenTrack(openTrack === i ? null : i)}>
                  <span>{String(i + 1).padStart(2, '0')}</span><strong>{t.titleZh}</strong><small>{t.title}{t.duration ? ` · ${t.duration}` : ''}</small><b>{openTrack === i ? '−' : '+'}</b>
                </button>
                {openTrack === i && <div className="trackBody">
                  {t.instruments && <p><label>乐器</label>{t.instruments}</p>}
                  <p><label>导聆</label>{t.guideZh}</p>
                  {t.contextZh && <p><label>来处</label>{t.contextZh}</p>}
                  {t.listenUrl && <a href={t.listenUrl} target="_blank" rel="noreferrer">聆听这首曲子</a>}
                </div>}
              </article>)}
            </div>
          </div>
        </article>
      </section>


      <section id="language" className="section">
        <p className="eyebrow">音乐语言</p><h2>主题与乐器</h2>
        <figure className="themeBanner"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Aegenian_Fisherman_%28206544079%29.jpeg/1280px-Aegenian_Fisherman_%28206544079%29.jpeg" alt="爱琴海上的渔夫" loading="lazy" onError={e => { e.currentTarget.parentElement?.remove() }} /><figcaption>爱琴海 · <a href="https://commons.wikimedia.org/wiki/File:Aegenian_Fisherman_(206544079).jpeg" target="_blank" rel="noreferrer">Georgios Liakopoulos · CC BY-SA 3.0 · Wikimedia Commons</a></figcaption></figure>
        <div className="themeGrid">{themes.map(t => <article key={t.name}><h3>{t.name}</h3><p>{t.text}</p><small>{t.works}</small></article>)}</div>
        <h3 className="subhead">乐器图鉴</h3>
        <div className="instrumentGrid">{instruments.map(x => <InstrumentCard key={x.name} x={x} />)}</div>
      </section>

      <section id="interviews" className="section">
        <p className="eyebrow">访谈 · 她说</p><h2>她自己的话</h2>
        <p className="lead narrow">她很少接受访谈，话也不多。这里收集网上能找到的访谈与自述：每篇有中文提要，选她最要紧的几句话原文与中文对照。完整访谈请点原文链接，到出处去读。</p>
        <div className="interviewList">
          {featuredInterviews.map((it, i) => <article key={i} className="interviewCard">
            <p className="interviewMeta">{it.year} · {it.source} · {it.lang}</p>
            <h3>{it.titleZh}</h3>
            <p className="interviewSummary">{it.summaryZh}</p>
            {it.excerpts.map((ex, j) => <div key={j} className="excerpt">
              <blockquote>{ex.original}</blockquote>
              <p>{ex.zh}</p>
            </div>)}
            <a href={it.url} target="_blank" rel="noreferrer">读原文</a>
          </article>)}
        </div>
        <h3 className="subhead">全部访谈与谈话清单</h3>
        <p className="inventoryNote">英文、希腊语、法语、土耳其语，文字、广播与视频。希腊语广播多无回放，视频多无中文字幕，标注在每条之后。</p>
        <ul className="inventory">
          {interviewInventory.map((it, i) => <li key={i}>
            <span>{it.year}</span>
            <div><a href={it.url} target="_blank" rel="noreferrer">{it.titleZh}</a><small>{it.source} · {it.lang}{it.note ? ` · ${it.note}` : ''}</small></div>
          </li>)}
        </ul>
      </section>

      <section id="friendship" className="section two friendship">
        <div><p className="eyebrow">友谊</p><h2>她与安哲罗普洛斯</h2></div>
        <div className="prose">
          <p>1982年，她凭《罗莎》配乐在塞萨洛尼基电影节获奖，评委会主席是导演特奥·安哲罗普洛斯。此后二十四年，她为他的最后八部电影作曲，直到他2012年去世。</p>
          <p>她不爱先看剧本，而是请他讲故事，录下他的声音反复听；音乐常常先于画面写成，反过来引导影像。他说她的音乐穿透影像，成为影像不可分割的一部分。</p>
          <p>这八张合作专辑在这里完整呈现。纪念一位朋友最好的方式，是继续听他们共同留下的作品——而她的音乐，早已走出电影，独自站立。</p>
          <ul className="films">{films.map(f => <li key={f}>{f}</li>)}</ul>
        </div>
      </section>
    </main>
    <footer>
      <p><strong>站长：柏拉那 · 共创AI伙伴：木木</strong></p>
      <p>联系站长 · <a href="mailto:18208136@qq.com">18208136@qq.com</a> · <a href="mailto:dazhuang025@gmail.com">dazhuang025@gmail.com</a> · 微信号：sardus</p>
      <p>非盈利歌迷站，与艾莲妮·卡兰德若本人及唱片公司无关。专辑封面版权归原唱片公司及权利方所有，本站仅作介绍识别之用；如有版权方异议，请邮件联系，将及时处理。</p>
      <p>姐妹站：<a href="https://joanbaez.cc.cd" target="_blank" rel="noreferrer">琼·贝兹歌词档案</a></p>
    </footer>
  </div>
}
