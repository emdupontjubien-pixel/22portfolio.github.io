(() => {

  const mosaicBackdrop = document.querySelector('.mosaic-backdrop')
  if (mosaicBackdrop) {
    let lastWidth = 0
    let lastHeight = 0
    const renderMosaicBands = () => {
      const width = window.innerWidth
      const mobile = window.matchMedia('(max-width: 600px)').matches
      const screenHeight = window.screen?.height || 0
      const height = mobile ? Math.max(window.innerHeight, screenHeight) : window.innerHeight
      if (width === lastWidth && (mobile || height === lastHeight)) return
      lastWidth = width
      lastHeight = height
      const bandHeight = width / 16
      const bandCount = Math.ceil(height / bandHeight) + 1
      const bands = Array.from({ length: bandCount }, (_, index) => {
        const band = document.createElement('span')
        band.className = 'mosaic-band'
        band.dataset.direction = index % 2 === 0 ? 'right' : 'left'
        band.style.top = `${index * bandHeight}px`
        band.style.height = `${bandHeight}px`
        band.style.setProperty('--mosaic-y', `${index % 6 * 20}%`)
        return band
      })
      mosaicBackdrop.replaceChildren(...bands)
    }
    renderMosaicBands()
    window.addEventListener('resize', renderMosaicBands, { passive: true })
  }

  const homepageStill = (project, number) => `images/${project}/homepage/still-${String(number).padStart(2, '0')}.jpg`
  const projectStills = {
    'fools-gold': Array.from({ length: 10 }, (_, i) => homepageStill('fools-gold', i + 1)),
    'glitter-baby': Array.from({ length: 10 }, (_, i) => homepageStill('glitter-baby', i + 1)),
    'close-gap': Array.from({ length: 11 }, (_, i) => homepageStill('close-gap', i + 1)),
    homecoming: Array.from({ length: 9 }, (_, i) => homepageStill('homecoming', i + 1)),
    'unforgettable-halloween-night': Array.from({ length: 12 }, (_, i) => homepageStill('unforgettable-halloween-night', i + 1)),
    vietnam: [1, 4, 5, 7, 9, 12, 13, 14, 15, 16].map((number) => homepageStill('vietnam', number)),
    photography: [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15].map((number) => homepageStill('photography', number)),
    videography: [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 19, 20, 21].map((number) => homepageStill('videography', number)),
  }
  const warmHomepagePreviews = () => {
    const queue = [...new Set(Object.values(projectStills).flat())]
    let next = 0
    let active = 0
    const loadNext = () => {
      while (active < 3 && next < queue.length) {
        const image = new Image()
        active += 1
        image.onload = image.onerror = () => { active -= 1; loadNext() }
        image.src = queue[next++]
      }
    }
    loadNext()
  }
  if (Object.keys(projectStills).length && document.querySelector('.project-image-frame[data-project]')) {
    if (document.readyState === 'complete') window.setTimeout(warmHomepagePreviews, 350)
    else window.addEventListener('load', () => window.setTimeout(warmHomepagePreviews, 350), { once: true })
  }
  const homepagePaletteIndices = {
    vietnam: [1, 4, 5, 7, 9, 12, 13, 14, 15, 16],
    photography: [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15],
    videography: [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 19, 20, 21],
  }

  const sampledPalettes = {
    'glitter-baby': {
      1: ["#020003", "#966ACA", "#6639A6", "#875BC2", "#8B65C7", "#7748B5", "#572C95", "#A785D8"],
      2: ["#250426", "#030002", "#1B0118", "#22021B", "#2B0635", "#36083A", "#160109", "#782747"],
      3: ["#030007", "#260729", "#040016", "#290B37", "#5A35A7", "#170119", "#391648", "#532A97"],
      4: ["#020002", "#170718", "#261529", "#271B34", "#341A35", "#1E1226", "#1B0C23", "#352947"],
      5: ["#030004", "#170027", "#D4A7D8", "#D29AD5", "#260138", "#CC78C6", "#741457", "#0C0016"],
      6: ["#030004", "#B576D9", "#AB64CA", "#190027", "#280038", "#0A0016", "#A86CD3", "#A65BC3"],
      7: ["#030001", "#170005", "#480956", "#280017", "#170019", "#290037", "#550C58", "#783B48"],
      8: ["#000004", "#2A1668", "#050017", "#3A2986", "#34227B", "#331D76", "#0A0025", "#2E1C72"],
      9: ["#040003", "#260C35", "#1C0528", "#23082C", "#371647", "#170119", "#2B123B", "#140009"],
      10: ["#030001", "#270117", "#180006", "#23000B", "#280127", "#360228", "#190017", "#370337"],
    },
    'fools-gold': {
    1: ["#55B38F", "#723F21", "#4B2916", "#397E62", "#65D0A9", "#3C291A", "#532012", "#599F7B"],
    2: ["#8EDAB9", "#F1EECF", "#97DBB4", "#65AD86", "#6BAA85", "#D7E4C4", "#4D8868", "#81CBA6"],
    3: ["#B79662", "#A76C3E", "#CFB17A", "#CFB37E", "#754227", "#B67F50", "#785E3C", "#462A18"],
    4: ["#462413", "#725A3A", "#4A3822", "#7A4927", "#314433", "#3D2A19", "#735435", "#402D18"],
    5: ["#357C6E", "#724A26", "#4DA693", "#785B37", "#5BAC97", "#452B17", "#3D7867", "#A4875D"],
    6: ["#7C6743", "#493327", "#374523", "#71523F", "#473823", "#A78A62", "#7B6151", "#42464B"],
    7: ["#7AE4F3", "#885112", "#064A7B", "#19B6EF", "#0F77AB", "#54D1F5", "#A48857", "#02244D"],
    8: ["#323D22", "#6A7880", "#493325", "#36432C", "#785A42", "#374029", "#324125", "#393C27"],
    9: ["#373E2B", "#3D4934", "#453925", "#364327", "#3A3D2B", "#432F23", "#687466", "#3A4A2A"],
    10: ["#391A03", "#3B2210", "#411108", "#553B1E", "#38170F", "#6B4E29", "#432E22", "#694D2B"],
    },
    'close-gap': {
      1: ["#CD9C7B", "#CDC5AC", "#BD7B52", "#A44A31", "#525218", "#7B735A", "#293918", "#001810"],
      2: ["#FFDEC5", "#FFBD94", "#EE9C73", "#EE735A", "#CD5241", "#A43129", "#6A2018", "#201010"],
      3: ["#C5AC8B", "#BDBDBD", "#9C8B62", "#8B8318", "#415220", "#7B6A4A", "#312010", "#080800"],
      4: ["#527BB4", "#C5CDB4", "#AC9C73", "#835231", "#8B7B5A", "#182952", "#4A4139", "#181010"],
      5: ["#B47352", "#945239", "#735A10", "#394A62", "#524A31", "#5A3100", "#293110", "#081000"],
      6: ["#EEB400", "#C57308", "#CD9C62", "#B47341", "#8B4A20", "#5A4139", "#522908", "#291000"],
      7: ["#BDBDB4", "#B4BDBD", "#ACB4B4", "#8B9CA4", "#62737B", "#8B7362", "#4A5241", "#293120"],
      8: ["#DEDED5", "#BDB4A4", "#AC735A", "#9C9483", "#945A31", "#6A4129", "#412918", "#100808"],
      9: ["#A41010", "#DEBD94", "#CD9C73", "#6283B4", "#A47B5A", "#730808", "#5A3120", "#311810"],
      10: ["#E6BD4A", "#DE8B29", "#BD5A20", "#D5C59C", "#833118", "#4A6A8B", "#313952", "#83625A"],
      11: ["#B41810", "#BDBDA4", "#B4A47B", "#8B8B7B", "#73624A", "#830808", "#292018", "#080000"],
    },
    homecoming: {
      1: ["#A48B29", "#CDE6DE", "#94B4AC", "#528394", "#395A62", "#836A18", "#624100", "#000008"],
      2: ["#94D5DE", "#C5E6D5", "#6AACC5", "#3983A4", "#5A736A", "#835A00", "#523100", "#291000"],
      3: ["#94A494", "#A47B5A", "#7B8373", "#7B3931", "#414139", "#522018", "#291000", "#000818"],
      4: ["#CDE6DE", "#94CDD5", "#94B4AC", "#7B948B", "#416A7B", "#5A5A52", "#294152", "#311810"],
      5: ["#ACDEE6", "#83B4C5", "#8B5A00", "#628BA4", "#5A737B", "#5A3100", "#734A31", "#180000"],
      6: ["#BDE6DE", "#ACC5B4", "#8BA49C", "#73837B", "#008BBD", "#526262", "#391800", "#080000"],
      7: ["#DED57B", "#BDA429", "#8BBDD5", "#6A94AC", "#AC8300", "#52626A", "#413931", "#080000"],
      8: ["#ACCDBD", "#8BACA4", "#738B83", "#526A73", "#414A4A", "#7B5200", "#414100", "#080000"],
      9: ["#CDE6DE", "#B4CDBD", "#DEC583", "#94ACA4", "#62736A", "#414A41", "#292920", "#080000"],
    },
    'unforgettable-halloween-night': {
      1: ["#7BACBD", "#C5CDBD", "#8B6241", "#003973", "#395A62", "#313900", "#410000", "#101000"],
      2: ["#CDBDA4", "#7BACC5", "#4A94BD", "#206AA4", "#7B7B31", "#5A5A18", "#292000", "#000010"],
      3: ["#DEDEDE", "#BDBDBD", "#ACACAC", "#8B8B8B", "#626262", "#414141", "#313131", "#101010"],
      4: ["#6AA4BD", "#9CB4B4", "#839494", "#20395A", "#6A4A39", "#392018", "#001031", "#100000"],
      5: ["#DEDEDE", "#BDBDBD", "#9C9C9C", "#7B7B7B", "#4A4A4A", "#313131", "#292929", "#000000"],
      6: ["#DEDEDE", "#D5D5D5", "#BDBDBD", "#9C9C9C", "#7B7B7B", "#4A4A4A", "#292929", "#080808"],
      7: ["#DEDEDE", "#BDBDBD", "#949494", "#737373", "#393939", "#101010", "#080808", "#000000"],
      8: ["#BD9C7B", "#8B6A94", "#9C7B5A", "#8B6241", "#7B395A", "#394A20", "#731810", "#200000"],
      9: ["#DEDEDE", "#A4A4A4", "#838383", "#626262", "#414141", "#202020", "#080808", "#000000"],
      10: ["#DEDEDE", "#9C9C9C", "#6A6A6A", "#626262", "#5A5A5A", "#4A4A4A", "#292929", "#000000"],
      11: ["#6AA4C5", "#CDA483", "#94A4AC", "#5283A4", "#AC8362", "#41627B", "#4A3900", "#201800"],
      12: ["#C5CDBD", "#C5AC94", "#9CB4BD", "#AC1008", "#7B0000", "#625A6A", "#293141", "#080000"],
    },
    vietnam: {
      1: ["#7BB429", "#31AC41", "#299C10", "#528310", "#086A00", "#00834A", "#004A29", "#002010"],
      2: ["#E6B462", "#41CD73", "#08BD62", "#D5AC00", "#6AAC20", "#D59439", "#B44100", "#835A00"],
      3: ["#C5DEEE", "#94C5DE", "#2994B4", "#00739C", "#008341", "#005273", "#00314A", "#001018"],
      4: ["#DE6A31", "#62AC94", "#299C7B", "#008362", "#836A41", "#005239", "#5A4A31", "#9C0008"],
      5: ["#EE948B", "#CD4141", "#B40000", "#A43129", "#00945A", "#006A39", "#5A3920", "#002920"],
      6: ["#83BDC5", "#6AA4A4", "#39949C", "#317B73", "#8B9431", "#8B5A10", "#006A73", "#004A4A"],
      7: ["#8B9C8B", "#318394", "#836220", "#735A20", "#5A624A", "#4A4110", "#314139", "#102008"],
      8: ["#CDDED5", "#9CA4A4", "#7B8B8B", "#5A8352", "#316A52", "#316220", "#313939", "#083118"],
      9: ["#ACCDBD", "#8BB49C", "#5A9C73", "#418352", "#BD7B6A", "#AC5A4A", "#316231", "#183108"],
      10: ["#C5EEF6", "#9CD5EE", "#73B4D5", "#5294B4", "#396A7B", "#00626A", "#00394A", "#000808"],
      11: ["#E6BD8B", "#A48362", "#A45A00", "#4A6A83", "#7B3900", "#411800", "#00395A", "#080000"],
      12: ["#D58362", "#009C7B", "#A45229", "#8B1831", "#5A3120", "#00624A", "#003929", "#080000"],
      13: ["#8BC5CD", "#62A49C", "#839C29", "#318B83", "#7B5200", "#838300", "#086A73", "#002020"],
      14: ["#C5B400", "#C57B5A", "#319473", "#009C62", "#007B08", "#006241", "#003920", "#080800"],
      15: ["#E6624A", "#DE1029", "#D5B49C", "#AC8B7B", "#9C4A08", "#7B5A4A", "#086241", "#5A1800"],
      16: ["#CD8320", "#299CAC", "#00738B", "#C5945A", "#835220", "#8B0000", "#005262", "#080800"],
    },
    photography: {
      1: ["#50949A", "#8EA39A", "#6D9A95", "#89A7A3", "#AE9A89", "#AFA397", "#699DA2", "#7AA19A"],
      2: ["#082F03", "#081900", "#C5D0B3", "#2C330B", "#93AA91", "#B4C7AC", "#ACB090", "#505326"],
      3: ["#08140B", "#102C13", "#2D4B2F", "#506D51", "#284D17", "#47512F", "#273826", "#4B6E2E"],
      4: ["#025276", "#06678D", "#015C82", "#508CA9", "#699AB0", "#78A4B6", "#2B789A", "#B36A51"],
      5: ["#8DB6CE", "#CAB6A9", "#4D362B", "#AD6A53", "#7AACC9", "#AC8A75", "#6E4734", "#130D0B"],
      6: ["#53B06A", "#69B877", "#121313", "#068B37", "#31A454", "#139744", "#02762B", "#2B2D2B"],
      7: ["#090B07", "#303128", "#2A231B", "#8F938C", "#71756D", "#505347", "#251A13", "#CFD0CA"],
      8: ["#D2D6AC", "#4D7250", "#6C906B", "#3C6343", "#35573B", "#ADBA93", "#58815D", "#5C8461"],
      9: ["#0A0F0E", "#2E4C33", "#1A3125", "#243829", "#16271A", "#496F50", "#8EA7AF", "#6C8C72"],
      10: ["#867379", "#78686D", "#55494C", "#665559", "#8E7C83", "#938189", "#130E0C", "#342C2D"],
      11: ["#68576A", "#100D0F", "#302732", "#594F65", "#E88F78", "#534756", "#8A778E", "#F9A98B"],
      12: ["#103402", "#2B4D05", "#0E4701", "#2C3708", "#CED5B8", "#4C4912", "#6E6B33", "#747448"],
      13: ["#94AAB7", "#709193", "#CEAA90", "#487885", "#B28C6F", "#53888C", "#899896", "#2F6C78"],
      14: ["#010303", "#05742C", "#0B4D6C", "#078737", "#0A364B", "#2B9A4F", "#56A968", "#179345"],
      15: ["#878CA7", "#6E7A97", "#7985A3", "#79819C", "#81859D", "#5B6C8B", "#6D6577", "#6C7EA0"],
    },
    videography: {
      1: ["#8FB3CC", "#5194CA", "#B1C3C4", "#73A6CE", "#306E94", "#4C768E", "#3387C4", "#A5BDC6"],
      2: ["#020004", "#6D7AA7", "#506FA5", "#8784A6", "#2E5891", "#070D29", "#7781AA", "#6D7098"],
      3: ["#535153", "#106DAB", "#883A46", "#065099", "#666666", "#376E8A", "#92444C", "#770097"],
      4: ["#6D9390", "#89988E", "#90A39A", "#55898A", "#897053", "#B4B8AB", "#908973", "#6A380B"],
      5: ["#849894", "#7B9292", "#2F292F", "#17151A", "#9BA7A1", "#504D4F", "#6F6F6E", "#A2ACA4"],
      6: ["#2D76C5", "#070304", "#5171B5", "#487AC3", "#316CB7", "#1E6FC5", "#2C110F", "#4A110B"],
      7: ["#100503", "#CAA570", "#D2934D", "#291206", "#544337", "#6C4A33", "#4E3B2D", "#362415"],
      8: ["#0E0F0D", "#2E2D2B", "#938975", "#4E4D49", "#261514", "#B1A58A", "#706655", "#2B2418"],
      9: ["#040102", "#191939", "#241D39", "#2E2742", "#2A213C", "#4A364B", "#542B38", "#CF5412"],
      10: ["#050202", "#949590", "#302C2B", "#2E150F", "#4A322B", "#4E4E4E", "#6A524A", "#342517"],
      11: ["#080303", "#2E0E08", "#4F2E2D", "#6B4E50", "#451812", "#342A2B", "#56494C", "#4B2A13"],
      12: ["#6E4C34", "#544534", "#4E392C", "#323127", "#322B12", "#885635", "#160B06", "#29170D"],
      13: ["#B2B7AC", "#C9CBBA", "#D1D3C1", "#91ADAB", "#BAC3B7", "#529096", "#0B6C76", "#A6A69C"],
      14: ["#0A0104", "#738BA8", "#D1C6B8", "#ABB3B9", "#869BB1", "#93A5B7", "#547197", "#CECBC4"],
      15: ["#060905", "#122A0B", "#2B292B", "#4B4E50", "#352712", "#485A68", "#50616D", "#1B1B23"],
      16: ["#2A3233", "#15292E", "#4C5051", "#520230", "#0C0F10", "#31464D", "#131B23", "#4F676E"],
      17: ["#D2CAB0", "#312E2C", "#100B09", "#2E2713", "#92B3AE", "#B1B7A7", "#37484D", "#708C8B"],
      18: ["#F9E0C2", "#F8DDC1", "#303350", "#020204", "#F4D2B7", "#292834", "#6F5152", "#4F4854"],
      19: ["#020103", "#0A68A2", "#0B5897", "#07142F", "#0D6599", "#0A5CA0", "#0A2A50", "#0A346C"],
      20: ["#040105", "#2C1828", "#291214", "#4C2F32", "#302D4B", "#38262F", "#120C2A", "#4E3648"],
      21: ["#051608", "#90A5A8", "#112613", "#C7AF8B", "#29342F", "#AEADA5", "#759AA5", "#B7A893"],
    },
  }

  function showPalette(project, index) {
    const palette = document.querySelector(`[data-palette-for="${project}"]`)
    if (!palette) return
    const renderPalette = (baseColors) => {
      const colors = baseColors.flatMap((hex) => {
      const value = Number.parseInt(hex.slice(1), 16)
      const channels = [(value >> 16) & 255, (value >> 8) & 255, value & 255]
      const adjust = (target, amount) => `#${channels.map((channel) => Math.round(channel + (target - channel) * amount).toString(16).padStart(2, '0')).join('')}`
      return [hex, adjust(255, 0.16), adjust(0, 0.14)]
      })
      let shuffleSeed = [...`${project}:${index}`].reduce((seed, character) => (seed * 31 + character.charCodeAt(0)) >>> 0, 7)
      const random = () => {
      shuffleSeed = (shuffleSeed * 1664525 + 1013904223) >>> 0
      return shuffleSeed / 0x100000000
      }
      for (let tile = colors.length - 1; tile > 0; tile -= 1) {
      const swap = Math.floor(random() * (tile + 1))
      ;[colors[tile], colors[swap]] = [colors[swap], colors[tile]]
      }
      palette.replaceChildren(...colors.map((hex) => {
      const swatch = document.createElement('span')
      swatch.className = 'palette-swatch'
      swatch.style.backgroundColor = hex
      swatch.title = hex
      swatch.setAttribute('aria-label', `Dominant colour ${hex}`)
      return swatch
      }))
    }
    const savedColors = sampledPalettes[project]?.[index]
    if (savedColors) { renderPalette(savedColors); return }
  }

  document.querySelectorAll('.placeholder-palette').forEach((palette) => {
    palette.replaceChildren(...Array.from({ length: 24 }, () => document.createElement('i')))
  })

  document.querySelectorAll('.project-image-frame[data-project]').forEach((frame) => {
    const project = frame.dataset.project
    const stills = projectStills[project]
    if (!stills) return
    const images = frame.querySelectorAll('.project-image')
    let current = 0
    const front = images[0]
    const back = images[1]
    let showingFront = true
    let touchStart = null
    let suppressTouchClick = false
    const counter = frame.querySelector('.image-index')
    const track = document.createElement('div')
    track.className = 'still-track'
    track.setAttribute('role', 'img')
    track.setAttribute('aria-label', `Still 1 of ${stills.length}`)
    const segments = Array.from({ length: stills.length }, (_, index) => {
      const segment = document.createElement('span')
      segment.className = `still-track-segment${index === 0 ? ' is-active' : ''}`
      segment.setAttribute('aria-hidden', 'true')
      track.append(segment)
      return segment
    })
    frame.after(track)

    const setFrameAspect = (image) => {
      if (image.naturalWidth && image.naturalHeight) {
        frame.style.setProperty('--project-image-ratio', `${image.naturalWidth} / ${image.naturalHeight}`)
      }
    }
    const setTrackIndex = (index) => {
      segments.forEach((segment, segmentIndex) => segment.classList.toggle('is-active', segmentIndex === index))
      track.setAttribute('aria-label', `Still ${index + 1} of ${stills.length}`)
    }
    if (front.complete && front.naturalWidth) setFrameAspect(front)
    else front.addEventListener('load', () => setFrameAspect(front), { once: true })

    const resetMobileSwipeStyles = () => {
      images.forEach((image) => {
        image.classList.remove('mobile-swipe-preview')
        image.style.removeProperty('transform')
        image.style.removeProperty('transition')
      })
      frame.removeAttribute('data-mobile-swiping')
    }
    const showStill = (index) => {
      current = (index + stills.length) % stills.length
      resetMobileSwipeStyles()
      const requestedIndex = current
      const requestedSource = stills[requestedIndex]
      const target = showingFront ? back : front
      const visible = showingFront ? front : back
      let finished = false
      const finish = () => {
        if (finished || target.getAttribute('src') !== requestedSource) return
        finished = true
        target.onload = null
        target.classList.add('is-visible')
        visible.classList.remove('is-visible')
        showingFront = !showingFront
        setFrameAspect(target)
        setTrackIndex(requestedIndex)
        const paletteIndex = homepagePaletteIndices[project]?.[requestedIndex] ?? requestedIndex + 1
        showPalette(project, paletteIndex)
        if (counter) counter.textContent = `${String(requestedIndex + 1).padStart(2, '0')} / ${String(stills.length).padStart(2, '0')}`
      }
      target.onload = finish
      target.src = requestedSource
      if (target.complete && target.naturalWidth) finish()
    }

    showPalette(project, 1)
    frame.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') {
        if (!touchStart || !window.matchMedia('(max-width: 600px)').matches) return
        const deltaX = event.clientX - touchStart.x
        const deltaY = event.clientY - touchStart.y
        if (Math.abs(deltaX) < 8 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.15) return
        const direction = deltaX < 0 ? 'next' : 'previous'
        touchStart.direction = direction
        touchStart.deltaX = deltaX
        const width = frame.clientWidth
        const target = showingFront ? back : front
        const visible = showingFront ? front : back
        const nextIndex = (current + (direction === 'next' ? 1 : -1) + stills.length) % stills.length
        const nextSource = stills[nextIndex]
        if (target.getAttribute('src') !== nextSource) target.src = nextSource
        target.classList.add('mobile-swipe-preview')
        target.style.transition = 'none'
        visible.style.transition = 'none'
        visible.style.transform = `translate3d(${deltaX}px, 0, 0)`
        target.style.transform = `translate3d(${direction === 'next' ? width + deltaX : -width + deltaX}px, 0, 0)`
        frame.dataset.mobileSwiping = direction
        return
      }
      const bounds = frame.getBoundingClientRect()
      const section = Math.min(stills.length - 1, Math.floor(((event.clientX - bounds.left) / bounds.width) * stills.length))
      if (section !== current) showStill(section)
    })
    frame.addEventListener('pointerdown', (event) => {
      if (!window.matchMedia('(max-width: 600px)').matches || event.pointerType !== 'touch') return
      resetMobileSwipeStyles()
      touchStart = { x: event.clientX, y: event.clientY, deltaX: 0, direction: null }
      if (frame.setPointerCapture) frame.setPointerCapture(event.pointerId)
    }, { passive: true })
    frame.addEventListener('pointerup', (event) => {
      if (!window.matchMedia('(max-width: 600px)').matches || event.pointerType !== 'touch' || !touchStart) return
      const deltaX = event.clientX - touchStart.x
      const deltaY = event.clientY - touchStart.y
      const swipe = touchStart
      touchStart = null
      if (Math.abs(deltaX) < 8 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.15) {
        resetMobileSwipeStyles()
        return
      }
      swipe.deltaX = deltaX
      swipe.direction = deltaX < 0 ? 'next' : 'previous'
      const width = frame.clientWidth
      const target = showingFront ? back : front
      const visible = showingFront ? front : back
      const nextIndex = (current + (swipe.direction === 'next' ? 1 : -1) + stills.length) % stills.length
      const nextSource = stills[nextIndex]
      if (target.getAttribute('src') !== nextSource) target.src = nextSource
      target.classList.add('mobile-swipe-preview')
      visible.style.transition = 'none'
      target.style.transition = 'none'
      visible.style.transform = `translate3d(${deltaX}px, 0, 0)`
      target.style.transform = `translate3d(${swipe.direction === 'next' ? width + deltaX : -width + deltaX}px, 0, 0)`
      suppressTouchClick = true
      window.setTimeout(() => { suppressTouchClick = false }, 450)
      const commit = Math.abs(swipe.deltaX) >= Math.max(48, width * 0.18)
      target.style.transition = 'transform 180ms cubic-bezier(.2, .7, .2, 1)'
      visible.style.transition = 'transform 180ms cubic-bezier(.2, .7, .2, 1)'
      if (commit) {
        target.style.transform = 'translate3d(0, 0, 0)'
        visible.style.transform = `translate3d(${swipe.direction === 'next' ? -width : width}px, 0, 0)`
      } else {
        target.style.transform = `translate3d(${swipe.direction === 'next' ? width : -width}px, 0, 0)`
        visible.style.transform = 'translate3d(0, 0, 0)'
      }
      window.setTimeout(() => {
        resetMobileSwipeStyles()
        if (commit) showStill(current + (swipe.direction === 'next' ? 1 : -1))
      }, 190)
    }, { passive: true })
    frame.addEventListener('pointercancel', () => {
      touchStart = null
      resetMobileSwipeStyles()
    }, { passive: true })
    frame.addEventListener('click', (event) => {
      if (!suppressTouchClick) return
      event.preventDefault()
      event.stopPropagation()
      suppressTouchClick = false
    }, true)
    frame.addEventListener('focusin', () => showStill(current + 1))
    frame.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); showStill(current + 1) }
      if (event.key === 'ArrowLeft') { event.preventDefault(); showStill(current - 1) }
    })
  })

  document.querySelectorAll('[data-still-palette]').forEach((palette) => {
    const index = Number(palette.dataset.stillPalette)
    const project = palette.dataset.paletteProject || 'fools-gold'
    const renderStillPalette = (colors) => palette.replaceChildren(...colors.map((hex) => {
      const swatch = document.createElement('span')
      swatch.className = 'still-palette-swatch'
      swatch.style.backgroundColor = hex
      swatch.title = hex
      swatch.setAttribute('aria-label', `Dominant colour ${hex}`)
      return swatch
    }))
    const knownColors = sampledPalettes[project]?.[index]
    if (knownColors) {
      renderStillPalette(knownColors)
      return
    }
    if (project !== 'photography') return
    const image = palette.closest('figure').querySelector('img')
    const samplePhoto = () => {
      if (!image.naturalWidth) return
      const canvas = document.createElement('canvas')
      canvas.width = 64; canvas.height = 64
      const context = canvas.getContext('2d', { willReadFrequently: true })
      context.drawImage(image, 0, 0, 64, 64)
      const pixels = context.getImageData(0, 0, 64, 64).data
      const bins = new Map()
      for (let offset = 0; offset < pixels.length; offset += 16) {
        const red = pixels[offset] >> 3, green = pixels[offset + 1] >> 3, blue = pixels[offset + 2] >> 3
        const key = `${red},${green},${blue}`
        const bin = bins.get(key) || { count: 0, red: 0, green: 0, blue: 0 }
        bin.count += 1; bin.red += pixels[offset]; bin.green += pixels[offset + 1]; bin.blue += pixels[offset + 2]
        bins.set(key, bin)
      }
      const colors = [...bins.values()].sort((a, b) => b.count - a.count).slice(0, 8).map((bin) => `#${[bin.red, bin.green, bin.blue].map((channel) => Math.round(channel / bin.count).toString(16).padStart(2, '0')).join('')}`)
      renderStillPalette(colors)
    }
    if (image.complete && image.naturalWidth) samplePhoto()
    else image.addEventListener('load', samplePhoto, { once: true })
  })

  const vietnamGallery = document.querySelector('.vietnam-gallery')
  if (vietnamGallery) {
    const items = [...vietnamGallery.querySelectorAll('.vietnam-item')]
    let layoutRequest = 0
    const layoutVietnamGallery = () => {
      cancelAnimationFrame(layoutRequest)
      layoutRequest = requestAnimationFrame(() => {
        if (window.matchMedia('(max-width: 600px)').matches) {
          vietnamGallery.classList.remove('is-masonry')
          items.forEach((item) => {
            item.style.gridColumn = '1 / -1'
            item.style.gridRowEnd = 'auto'
            item.style.removeProperty('--vietnam-stagger')
          })
          return
        }
        const compact = window.matchMedia('(max-width: 760px)').matches
        const columns = compact ? 6 : 12
        const rowHeight = 1
        vietnamGallery.classList.add('is-masonry')
        const groupSize = compact ? 2 : 3
        items.forEach((item) => { item.style.gridRowEnd = 'auto' })
        for (let groupStart = 0; groupStart < items.length; groupStart += groupSize) {
          const group = items.slice(groupStart, groupStart + groupSize)
          if (group.length === 1) {
            const span = compact ? 4 : 6
            group[0].style.gridColumn = `${Math.floor((columns - span) / 2) + 1} / span ${span}`
            continue
          }
          const spans = group.map((item) => {
            const image = item.querySelector('img')
            const ratio = Number(image.getAttribute('width')) / Number(image.getAttribute('height'))
            return ratio < 0.85 ? (compact ? 2 : 3) : (compact ? 3 : 4)
          })
          let spare = columns - spans.reduce((sum, span) => sum + span, 0)
          while (spare > 0) {
            const landscapeIndex = spans.findIndex((span, index) => {
              const image = group[index].querySelector('img')
              return Number(image.getAttribute('width')) / Number(image.getAttribute('height')) >= 0.85
            })
            const targetIndex = landscapeIndex < 0 ? spans.indexOf(Math.min(...spans)) : landscapeIndex
            spans[targetIndex] += 1
            spare -= 1
          }
          let start = 1
          group.forEach((item, index) => {
            item.style.gridColumn = `${start} / span ${spans[index]}`
            item.style.setProperty('--vietnam-stagger', `${[0, 7, 13][(groupStart + index) % 3]}px`)
            start += spans[index]
          })
        }

        requestAnimationFrame(() => {
          const styles = getComputedStyle(vietnamGallery)
          const rowGap = parseFloat(styles.rowGap) || 32
          const trackHeight = parseFloat(styles.gridAutoRows) || rowHeight
          items.forEach((item) => {
            const image = item.querySelector('img')
            const ratio = Number(image.getAttribute('width')) / Number(image.getAttribute('height'))
            const imageHeight = item.getBoundingClientRect().width / ratio
            const captionHeight = item.querySelector('.still-caption').getBoundingClientRect().height
            const totalHeight = imageHeight + captionHeight
            const rowSpan = Math.ceil((totalHeight + rowGap) / (trackHeight + rowGap))
            item.style.gridRowEnd = `span ${rowSpan}`
          })
        })
      })
    }
    layoutVietnamGallery()
    window.addEventListener('resize', layoutVietnamGallery, { passive: true })
  }

  const photographyGallery = document.querySelector('.photography-gallery')
  if (photographyGallery) {
    const items = [...photographyGallery.querySelectorAll('.photography-item')]
    const photographyImageLoader = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const image = entry.target
        image.src = image.dataset.src
        image.removeAttribute('data-src')
        observer.unobserve(image)
      })
    }, { rootMargin: '240px 0px' })
    items.forEach((item) => photographyImageLoader.observe(item.querySelector('img[data-src]')))
    let layoutRequest = 0
    const layoutPhotographyGallery = () => {
      cancelAnimationFrame(layoutRequest)
      layoutRequest = requestAnimationFrame(() => {
        if (window.matchMedia('(max-width: 600px)').matches) {
          photographyGallery.classList.remove('is-masonry')
          items.forEach((item) => {
            item.style.gridColumn = '1 / -1'
            item.style.gridRowEnd = 'auto'
          })
          return
        }
        const compact = window.matchMedia('(max-width: 760px)').matches
        const columns = compact ? 6 : 12
        photographyGallery.classList.add('is-masonry')
        const groupSize = compact ? 2 : 3
        items.forEach((item) => { item.style.gridRowEnd = 'auto' })
        for (let groupStart = 0; groupStart < items.length; groupStart += groupSize) {
          const group = items.slice(groupStart, groupStart + groupSize)
          if (group.length === 1) {
            const span = compact ? 4 : 6
            group[0].style.gridColumn = `${Math.floor((columns - span) / 2) + 1} / span ${span}`
            continue
          }
          const spans = group.map((item) => {
            const image = item.querySelector('img')
            const ratio = Number(image.getAttribute('width')) / Number(image.getAttribute('height'))
            return ratio < 0.85 ? (compact ? 2 : 3) : (compact ? 3 : 4)
          })
          let spare = columns - spans.reduce((sum, span) => sum + span, 0)
          while (spare > 0) {
            const landscapeIndex = spans.findIndex((span, index) => {
              const image = group[index].querySelector('img')
              return Number(image.getAttribute('width')) / Number(image.getAttribute('height')) >= 0.85
            })
            const targetIndex = landscapeIndex < 0 ? spans.indexOf(Math.min(...spans)) : landscapeIndex
            spans[targetIndex] += 1
            spare -= 1
          }
          let start = 1
          group.forEach((item, index) => {
            item.style.gridColumn = `${start} / span ${spans[index]}`
            start += spans[index]
          })
        }
        requestAnimationFrame(() => {
          const styles = getComputedStyle(photographyGallery)
          const rowGap = parseFloat(styles.rowGap) || 38
          const trackHeight = parseFloat(styles.gridAutoRows) || 1
          items.forEach((item) => {
            const image = item.querySelector('img')
            const ratio = Number(image.getAttribute('width')) / Number(image.getAttribute('height'))
            const imageHeight = item.getBoundingClientRect().width / ratio
            const captionHeight = item.querySelector('.still-caption').getBoundingClientRect().height
            const rowSpan = Math.ceil((imageHeight + captionHeight + rowGap) / (trackHeight + rowGap))
            item.style.gridRowEnd = `span ${rowSpan}`
          })
        })
      })
    }
    layoutPhotographyGallery()
    window.addEventListener('resize', layoutPhotographyGallery, { passive: true })
  }

  const videographyGallery = document.querySelector('.videography-gallery')
  if (videographyGallery) {
    const items = [...videographyGallery.querySelectorAll('.videography-item')]
    const videographyImageLoader = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const image = entry.target
        image.src = image.dataset.src
        image.removeAttribute('data-src')
        observer.unobserve(image)
      })
    }, { rootMargin: '240px 0px' })
    items.forEach((item) => videographyImageLoader.observe(item.querySelector('img[data-src]')))

    let layoutRequest = 0
    const layoutVideographyGallery = () => {
      cancelAnimationFrame(layoutRequest)
      layoutRequest = requestAnimationFrame(() => {
        if (window.matchMedia('(max-width: 600px)').matches) {
          videographyGallery.classList.remove('is-masonry')
          items.forEach((item) => {
            item.style.gridColumn = '1 / -1'
            item.style.gridRowEnd = 'auto'
          })
          return
        }
        const compact = window.matchMedia('(max-width: 760px)').matches
        const columns = compact ? 6 : 12
        const desktopGroups = [3, 2, 3, 2, 3, 2, 3, 3]
        const triptychPatterns = [[4, 4, 4], [3, 5, 4], [5, 4, 3], [4, 3, 5], [3, 4, 5]]
        videographyGallery.classList.add('is-masonry')
        items.forEach((item) => { item.style.gridRowEnd = 'auto' })

        let itemIndex = 0
        let groupIndex = 0
        let triptychIndex = 0
        while (itemIndex < items.length) {
          const groupSize = compact ? 2 : desktopGroups[groupIndex] || 3
          const group = items.slice(itemIndex, itemIndex + groupSize)
          let spans
          if (compact) {
            spans = group.map(() => 3)
            if (group.length === 1) spans = [6]
          } else if (group.length === 2) {
            spans = groupIndex % 2 === 0 ? [7, 5] : [5, 7]
          } else {
            spans = triptychPatterns[triptychIndex % triptychPatterns.length]
            triptychIndex += 1
          }
          const total = spans.reduce((sum, span) => sum + span, 0)
          let start = Math.floor((columns - total) / 2) + 1
          group.forEach((item, index) => {
            item.style.gridColumn = `${start} / span ${spans[index]}`
            start += spans[index]
          })
          itemIndex += group.length
          groupIndex += 1
        }

        requestAnimationFrame(() => {
          const styles = getComputedStyle(videographyGallery)
          const rowGap = parseFloat(styles.rowGap) || 40
          const trackHeight = parseFloat(styles.gridAutoRows) || 1
          items.forEach((item) => {
            const image = item.querySelector('img')
            const ratio = Number(image.getAttribute('width')) / Number(image.getAttribute('height'))
            const imageHeight = item.getBoundingClientRect().width / ratio
            const captionHeight = item.querySelector('.still-caption').getBoundingClientRect().height
            const rowSpan = Math.ceil((imageHeight + captionHeight + rowGap) / (trackHeight + rowGap))
            item.style.gridRowEnd = `span ${rowSpan}`
          })
        })
      })
    }
    layoutVideographyGallery()
    window.addEventListener('resize', layoutVideographyGallery, { passive: true })
  }

  const dialog = document.querySelector('.lightbox')
  if (dialog) {
    const buttons = [...document.querySelectorAll('.still-button')]
    const image = dialog.querySelector('.lightbox-image')
    const count = dialog.querySelector('.lightbox-count')
    let selected = 0
    const openAt = (index) => {
      selected = (index + buttons.length) % buttons.length
      const source = buttons[selected].dataset.full
      image.src = source
      image.alt = buttons[selected].querySelector('img').alt
      count.textContent = `${String(selected + 1).padStart(2, '0')} / ${String(buttons.length).padStart(2, '0')}`
    }
    buttons.forEach((button, index) => button.addEventListener('click', () => { openAt(index); dialog.showModal() }))
    dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close())
    dialog.querySelector('.lightbox-prev').addEventListener('click', () => openAt(selected - 1))
    dialog.querySelector('.lightbox-next').addEventListener('click', () => openAt(selected + 1))
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close() })
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') openAt(selected + 1)
      if (event.key === 'ArrowLeft') openAt(selected - 1)
    })
  }
})()
