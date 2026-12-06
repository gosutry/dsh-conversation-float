 window.__ModuleLoader__.load({
  id: 'dsh-conversation-float',
  factory(require) {
    'use strict'

    const React = require('react')
    const ReactDOM = require('react-dom')
    const h = React.createElement

    const NS = 'dsh-conversation-float'

     const primitives = (() => {
      try {
        return require('@deepseek-ai/dsh-client-ui-primitives') ?? null
      } catch {
        return null
      }
    })()
    const MenuItemButton = primitives?.MenuItemButton ?? null
     const PanelLeftIcon = primitives?.IconPanelLeftOutlineRegular ?? null

     const COPY = {
      "zh": {
        "conversation": "会话",
        "floatTitle": "会话浮窗",
        "showDsh": "显示 DSH 界面",
        "hideDsh": "隐藏 DSH 界面",
        "moveLeft": "会话收至此处",

        "moveRight": "会话移至此处",
        "stow": "放进左栏",
        "center": "回到中间",
        "dock": "停到右栏",
        "toMain": "将主对话",
        "switchTo": "切换到当前会话",
        "minimize": "收起浮窗",
        "group": "浮窗分组",
        "groupTitle": "浮窗分组",
        "groupHint": "选一格放下当前浮窗；未被移动或缩放的浮窗会一直占着这一格，格子之间的边可以拖动。",
        "groupHalves": "左右两格",
        "groupQuad": "四格",
        "groupLeft": "左格",
        "groupRight": "右格",
        "groupTL": "左上",
        "groupTR": "右上",
        "groupBL": "左下",
        "groupBR": "右下",
        "groupBlocked": "这一格已被另一个浮窗占用",
        "groupRelease": "取消当前浮窗的分组",
        "groupSwitchBlocked": "同一列有两个浮窗，先移开一个再切换布局",
        "close": "关闭浮窗",
        "description": "把会话视图做成 DSH 内部的浮窗：拖到左边收进左栏抽屉、拖到中间回到中栏、拖到右边停进右侧栏。"
      },
      "en": {
        "conversation": "Conversation",
        "floatTitle": "Conversation float",
        "showDsh": "Show DSH",
        "hideDsh": "Hide DSH",
        "moveLeft": "Stow the conversation here",

        "moveRight": "Move the conversation here",
        "stow": "Stow in the left sidebar",
        "center": "Return to the middle",
        "dock": "Dock in the right sidebar",
        "toMain": "Main conversation: ",
        "switchTo": "Switch to this conversation",
        "minimize": "Minimize",
        "group": "Float group",
        "groupTitle": "Float group",
        "groupHint": "Pick a cell for this float. Until it is moved or resized, it keeps that cell; the edges between cells can be dragged.",
        "groupHalves": "Two columns",
        "groupQuad": "Four cells",
        "groupLeft": "Left",
        "groupRight": "Right",
        "groupTL": "Top left",
        "groupTR": "Top right",
        "groupBL": "Bottom left",
        "groupBR": "Bottom right",
        "groupBlocked": "This cell already belongs to another float",
        "groupRelease": "Take this float out of the group",
        "groupSwitchBlocked": "Two floats share one column; move one away first",
        "close": "Close",
        "description": "Turns the Conversation view into a floating window inside DSH: drag it left to stow it in the left sidebar drawer, centre to return it to the middle column, right to dock it in the right sidebar."
      },
      "de": {
        "conversation": "Konversation",
        "floatTitle": "Konversations-Float",
        "showDsh": "DSH anzeigen",
        "hideDsh": "DSH ausblenden",
        "moveLeft": "Konversation hierher legen",

        "moveRight": "Konversation hierher verschieben",
        "stow": "In der linken Seitenleiste ablegen",
        "center": "Zurück in die Mitte",
        "dock": "In der rechten Seitenleiste andocken",
        "toMain": "Hauptkonversation: ",
        "switchTo": "Zu dieser Konversation wechseln",
        "minimize": "Minimieren",
        "group": "Fenstergruppe",
        "groupTitle": "Fenstergruppe",
        "groupHint": "Wähle ein Feld für dieses Fenster. Solange es nicht verschoben oder in der Größe geändert wird, bleibt es im Feld; die Kanten zwischen den Feldern lassen sich ziehen.",
        "groupHalves": "Zwei Spalten",
        "groupQuad": "Vier Felder",
        "groupLeft": "Links",
        "groupRight": "Rechts",
        "groupTL": "Oben links",
        "groupTR": "Oben rechts",
        "groupBL": "Unten links",
        "groupBR": "Unten rechts",
        "groupBlocked": "Dieses Feld gehört bereits einem anderen Fenster",
        "groupRelease": "Gruppierung dieses Fensters aufheben",
        "groupSwitchBlocked": "Zwei Fenster in derselben Spalte; erst eines herausnehmen",
        "close": "Schließen",
        "description": "Macht die Konversationsansicht zu einem schwebenden Fenster innerhalb von DSH: nach links gezogen legt sie sich in der linken Seitenleiste ab, in der Mitte kehrt sie in die mittlere Spalte zurück, rechts dockt sie in der rechten Seitenleiste an."
      },
      "es": {
        "conversation": "Conversación",
        "floatTitle": "Ventana flotante de conversación",
        "showDsh": "Mostrar DSH",
        "hideDsh": "Ocultar DSH",
        "moveLeft": "Guardar la conversación aquí",

        "moveRight": "Mover la conversación aquí",
        "stow": "Guardar en la barra izquierda",
        "center": "Volver al centro",
        "dock": "Acoplar en la barra derecha",
        "toMain": "Conversación principal: ",
        "switchTo": "Cambiar a esta conversación",
        "minimize": "Minimizar",
        "group": "Agrupar ventanas",
        "groupTitle": "Agrupar ventanas",
        "groupHint": "Elige una celda para esta ventana. Mientras no se mueva ni cambie de tamaño, ocupará esa celda; los bordes entre celdas se pueden arrastrar.",
        "groupHalves": "Dos columnas",
        "groupQuad": "Cuatro celdas",
        "groupLeft": "Izquierda",
        "groupRight": "Derecha",
        "groupTL": "Arriba izq.",
        "groupTR": "Arriba der.",
        "groupBL": "Abajo izq.",
        "groupBR": "Abajo der.",
        "groupBlocked": "Esta celda ya pertenece a otra ventana",
        "groupRelease": "Quitar esta ventana del grupo",
        "groupSwitchBlocked": "Hay dos ventanas en la misma columna; mueve una antes de cambiar",
        "close": "Cerrar",
        "description": "Convierte la vista de conversación en una ventana flotante dentro de DSH: a la izquierda se guarda en la barra lateral izquierda, al centro vuelve a la columna central, a la derecha se acopla a la barra lateral derecha."
      },
      "fr": {
        "conversation": "Conversation",
        "floatTitle": "Fenêtre flottante de conversation",
        "showDsh": "Afficher DSH",
        "hideDsh": "Masquer DSH",
        "moveLeft": "Ranger la conversation ici",

        "moveRight": "Déplacer la conversation ici",
        "stow": "Placer dans la barre latérale gauche",
        "center": "Revenir au centre",
        "dock": "Ancrer dans la barre latérale droite",
        "toMain": "Conversation principale : ",
        "switchTo": "Passer à cette conversation",
        "minimize": "Réduire",
        "group": "Grouper les fenêtres",
        "groupTitle": "Grouper les fenêtres",
        "groupHint": "Choisissez une cellule pour cette fenêtre. Tant qu'elle n'est ni déplacée ni redimensionnée, elle occupe la cellule ; les bords entre cellules se font glisser.",
        "groupHalves": "Deux colonnes",
        "groupQuad": "Quatre cellules",
        "groupLeft": "Gauche",
        "groupRight": "Droite",
        "groupTL": "En haut à gauche",
        "groupTR": "En haut à droite",
        "groupBL": "En bas à gauche",
        "groupBR": "En bas à droite",
        "groupBlocked": "Cette cellule appartient déjà à une autre fenêtre",
        "groupRelease": "Retirer cette fenêtre du groupe",
        "groupSwitchBlocked": "Deux fenêtres dans la même colonne ; déplacez-en une avant de changer",
        "close": "Fermer",
        "description": "Transforme la vue de conversation en une fenêtre flottante à l'intérieur de DSH : à gauche elle se range dans la barre latérale gauche, au centre elle revient dans la colonne centrale, à droite elle s'ancre dans la barre latérale droite."
      },
      "ja": {
        "conversation": "会話",
        "floatTitle": "会話フロート",
        "showDsh": "DSH を表示",
        "hideDsh": "DSH を隠す",
        "moveLeft": "会話をここにしまう",

        "moveRight": "会話をここへ移動",
        "stow": "左サイドバーにしまう",
        "center": "中央に戻す",
        "dock": "右サイドバーにドッキング",
        "toMain": "メインの会話を",
        "switchTo": "この会話に切り替え",
        "minimize": "最小化",
        "group": "ウィンドウグループ",
        "groupTitle": "ウィンドウグループ",
        "groupHint": "このウィンドウを置く枠を選びます。移動もサイズ変更もしなければその枠を占め続け、枠の境目はドラッグできます。",
        "groupHalves": "左右2分割",
        "groupQuad": "4分割",
        "groupLeft": "左",
        "groupRight": "右",
        "groupTL": "左上",
        "groupTR": "右上",
        "groupBL": "左下",
        "groupBR": "右下",
        "groupBlocked": "この枠は別のウィンドウが使用中です",
        "groupRelease": "このウィンドウのグループを解除",
        "groupSwitchBlocked": "同じ列に2つあります。先に1つを移動してください",
        "close": "閉じる",
        "description": "会話ビューを DSH 内部のフロートウィンドウにします。左へドラッグすると左サイドバーに収まり、中央で中央列に戻り、右で右サイドバーにドッキングします。"
      },
      "pt": {
        "conversation": "Conversa",
        "floatTitle": "Janela flutuante da conversa",
        "showDsh": "Mostrar DSH",
        "hideDsh": "Ocultar DSH",
        "moveLeft": "Guardar a conversa aqui",

        "moveRight": "Mover a conversa para aqui",
        "stow": "Guardar na barra lateral esquerda",
        "center": "Voltar ao centro",
        "dock": "Ancorar na barra lateral direita",
        "toMain": "Conversa principal: ",
        "switchTo": "Mudar para esta conversa",
        "minimize": "Minimizar",
        "group": "Agrupar janelas",
        "groupTitle": "Agrupar janelas",
        "groupHint": "Escolha uma célula para esta janela. Enquanto não for movida nem redimensionada, ela ocupa a célula; as bordas entre células podem ser arrastadas.",
        "groupHalves": "Duas colunas",
        "groupQuad": "Quatro células",
        "groupLeft": "Esquerda",
        "groupRight": "Direita",
        "groupTL": "Superior esquerda",
        "groupTR": "Superior direita",
        "groupBL": "Inferior esquerda",
        "groupBR": "Inferior direita",
        "groupBlocked": "Esta célula já pertence a outra janela",
        "groupRelease": "Remover esta janela do grupo",
        "groupSwitchBlocked": "Duas janelas na mesma coluna; mova uma antes de mudar",
        "close": "Fechar",
        "description": "Transforma a vista de conversa em uma janela flutuante dentro do DSH: à esquerda ela fica na barra lateral esquerda, no centro volta à coluna central, à direita é ancorada na barra lateral direita."
      },
      "ru": {
        "conversation": "Беседа",
        "floatTitle": "Плавающее окно беседы",
        "showDsh": "Показать DSH",
        "hideDsh": "Скрыть DSH",
        "moveLeft": "Убрать беседу сюда",

        "moveRight": "Переместить беседу сюда",
        "stow": "Убрать в левую панель",
        "center": "Вернуть в центр",
        "dock": "Закрепить в правой панели",
        "toMain": "Основная беседа: ",
        "switchTo": "Перейти к этой беседе",
        "minimize": "Свернуть",
        "group": "Группа окон",
        "groupTitle": "Группа окон",
        "groupHint": "Выберите ячейку для этого окна. Пока оно не сдвинуто и не изменено в размере, оно занимает ячейку; границы ячеек можно тянуть.",
        "groupHalves": "Две колонки",
        "groupQuad": "Четыре ячейки",
        "groupLeft": "Слева",
        "groupRight": "Справа",
        "groupTL": "Сверху слева",
        "groupTR": "Сверху справа",
        "groupBL": "Снизу слева",
        "groupBR": "Снизу справа",
        "groupBlocked": "Эта ячейка уже занята другим окном",
        "groupRelease": "Убрать это окно из группы",
        "groupSwitchBlocked": "В одной колонке два окна; сначала сдвиньте одно",
        "close": "Закрыть",
        "description": "Превращает вид беседы в плавающее окно внутри DSH: влево — убрать в левую боковую панель, в центр — вернуть в средний столбец, вправо — закрепить в правой боковой панели."
      }
    }

    const LOCALES = ['zh', 'en', 'de', 'es', 'fr', 'ja', 'pt', 'ru']

    function localeKey() {
      const fromDocument = (document.documentElement.lang || '').toLowerCase().slice(0, 2)
      const fromBrowser = (navigator.language || '').toLowerCase().slice(0, 2)
      const key = LOCALES.includes(fromDocument) ? fromDocument : fromBrowser
      return LOCALES.includes(key) ? key : 'en'
    }

    function t(key) {
      const table = COPY[localeKey()] ?? COPY.en
      return table[key] ?? COPY.en[key] ?? key
    }
    const ANCHOR_ATTR = 'data-dsh-conversation-float-anchor'
     const ROW_MARK_ATTR = 'data-dsh-conversation-float-row'
     const RESCUE_ATTR = 'data-dsh-conversation-float-rescue'
     const RESCUE_ID = 'conversation-rescue:'
    const CHAT_ID = 'conversation-float-panel'
    const CHAT_KIND = 'conversation-float-panel'
     const CHAT_ADDRESS = 'dsh-resource://conversation-float'
     const DWELL_MS = 1200
     const ARMED_ATTR = 'data-dsh-conversation-float-armed'

     const FLOAT_ATTR = 'data-dockkit-float'
     const BODY_ATTR = 'data-dsh-conversation-float-body'
     const OWN_FLOAT_ATTR = 'data-dsh-conversation-float-float'
     const CHROME_ATTR = 'data-dsh-conversation-float-chromeless'
     const COLUMN_ATTR = 'data-dsh-conversation-float-column'
     const TRANSIT_ATTR = 'data-dsh-conversation-float-transit'
     const FACTORY_ATTR = 'data-dsh-conversation-float-factory'
     const FACTORY_LIVE_ATTR = 'data-dsh-conversation-float-factory-live'

    let sidebarRight = null
    let layout = null
    let movedColumn = null
    let movedFrom = null
     let chromeless = false

     const stateListeners = new Set()

    function notifyState() {
      for (const fn of stateListeners) fn()
    }
     const layoutListeners = new Set()
     let inLayout = false
     let lastPageOpen = false
     let lastSelected = null
     let passMemo = null
     let columnMovedInPass = false
    function beginPass() {
      passMemo = { column: null, columnKnown: false, live: null, liveKnown: false, page: false, pageKnown: false }
      columnMovedInPass = false
    }
    function endPass() {
      passMemo = null
    }
     function noteColumnMoved() {
      columnMovedInPass = true
    }
    function notifyLayout() {
      if (inLayout) return
         followSelection()
      const pageOpen = mainPanelOpen()
      const pageChanged = pageOpen !== lastPageOpen
      lastPageOpen = pageOpen
             const selectedNow = selectedSession()
      const selectedChanged = selectedNow !== lastSelected
      lastSelected = selectedNow
      if (pageOpen && !pageChanged && !selectedChanged) return
      inLayout = true
      beginPass()
      try {
           try {
          reconcileLiveColumn()
        } catch (error) {
          report('[conversation-float] column reconcile failed:', error)
        }
        for (const listener of [...layoutListeners]) {
          try {
            listener()
          } catch (error) {
            report('[conversation-float] layout pass failed:', error)
          }
        }
            if (columnMovedInPass) {
          try {
            healComposer()
          } catch (error) {
            report('[conversation-float] composer heal failed:', error)
          }
        }
        refreshSwitchChips()
          scheduleRescueSync()
          for (const win of windows.values()) syncScrollbar(win)
      } finally {
        inLayout = false
        endPass()
      }
    }
     let pendingChromeless = false
     let lastBand = null
     let chromeApplyStop = null
     let pendingMinimise = false
     let sessions = null
     let preview = null

     const pendingWaits = new Set()

    function cancelWaits() {
      for (const stop of [...pendingWaits]) stop()
      pendingWaits.clear()
    }

     function untilFrame(check, then, deadlineMs = 2000, onExpire = null) {
      const started = performance.now()
      let raf = 0
      let done = false
      const stop = () => {
        if (done) return
        done = true
        pendingWaits.delete(stop)
        if (raf !== 0) window.cancelAnimationFrame(raf)
      }
      const step = () => {
        raf = 0
        if (done) return
        let ok = false
        try { ok = check() === true } catch { ok = false }
        if (ok) {
          stop()
          try { then?.() } catch (error) { report('[conversation-float] a deferred step failed:', error) }
          return
        }
        if (performance.now() - started > deadlineMs) {
          stop()
          try { onExpire?.() } catch (error) { report('[conversation-float] a deferred fallback failed:', error) }
          return
        }
        raf = window.requestAnimationFrame(step)
      }
      pendingWaits.add(stop)
      raf = window.requestAnimationFrame(step)
      return stop
    }

      function floatDebugEnabled() {
      try {
        if (window.__dshFloatDebug === true) return true
        return /[?&]dshFloatDebug=1\b/.test(window.location.search)
      } catch {
        return false
      }
    }

    function report(...args) {
      try {
        window.__dshFloatLastError = {
          at: Date.now(),
          text: args.map((value) => (value && value.stack) || String(value)).join(' '),
        }
      } catch {   }
      console.warn(...args)
    }

     function findColumn() {
      if (passMemo !== null && passMemo.columnKnown) return passMemo.column
      const column = movedColumn !== null && movedColumn.isConnected ? movedColumn : scanColumn()
      if (passMemo !== null) {
        passMemo.column = column
        passMemo.columnKnown = true
      }
      return column
    }

     function scanColumn() {
        const insideOurs = (el) => el !== null && el.closest(`[${WINDOW_ATTR}]`) !== null
      const candidates = [
        [...document.querySelectorAll('[data-conversation-session]')].find((el) => !insideOurs(el)) ?? null,
        document.querySelector(`[${ANCHOR_ATTR}]`),
        document.querySelector('[data-conversation-header-corner]'),
        document.querySelector('[data-conversation-tabs]'),
      ]
      for (const anchor of candidates) {
        if (anchor === null || insideOurs(anchor)) continue
            const body = anchor.closest(`[${BODY_ATTR}]`)
        if (body !== null) {
              for (const child of Array.from(body.children)) {
            if (child.hasAttribute(COLUMN_ATTR) && child.contains(anchor)) return child
          }
          return null
        }
        let node = anchor
        while (node.parentElement !== null) {
          const parent = node.parentElement
          if (parent.querySelector(':scope > [data-shell-overlay]') !== null) return node
          node = parent
        }
      }
      return null
    }

    function attachColumn(container, keepHome = false) {
      const column = findColumn()
      if (column === null || container === null) return null
        if (column.contains(container)) return null
        if (!keepHome || movedFrom === null) {
        const parent = column.parentNode
           const fromHost = parent !== null && typeof parent.closest === 'function'
          && (parent.closest(`[${WINDOW_ATTR}]`) !== null || parent.closest(`[${BODY_ATTR}]`) !== null)
        if (fromHost) {
          const seat = homeSeat(null)
          movedFrom = seat === null ? null : { parent: seat.parent, next: seat.before }
        } else {
          movedFrom = { parent, next: column.nextSibling }
        }
      }
      movedColumn = column
      column.setAttribute(COLUMN_ATTR, '')
      column.style.width = "100%"
      column.style.height = "100%"
      column.style.minWidth = "0"
      column.style.minHeight = "0"
      column.style.overflow = "hidden"
      container.appendChild(column)
      column.removeAttribute(TRANSIT_ATTR)
      noteColumnMoved()
      const ownPanel = floatPanel()
      if (ownPanel !== null) ownPanel.setAttribute(OWN_FLOAT_ATTR, '')

         if (pendingMinimise && flushPendingMinimise()) return column

        if (pendingChromeless) setChromeless(true)
      return column
    }

     function homeSeat(home) {
      if (home !== null && home.parent !== null && home.parent.isConnected) {
        const next = home.next
        if (next === null || next.parentNode === home.parent) return { parent: home.parent, before: next }
      }
      const overlay = document.querySelector('[data-shell-overlay]')
      const frame = overlay === null ? null : overlay.parentElement
      if (frame === null) return null
      const before = frame.querySelector(':scope > [data-rightbar-col]') ??
        frame.querySelector(':scope > [data-shell-bottom]') ??
        frame.querySelector(':scope > [data-shell-overlay]')
      return { parent: frame, before }
    }

     function currentCenter() {
      const overlay = document.querySelector('[data-shell-overlay]')
      const frame = overlay === null ? null : overlay.parentElement
      if (frame === null) return null
      for (const child of Array.from(frame.children)) {
        if (child === frame.firstElementChild) continue
        if (child.hasAttribute('data-rightbar-col')) continue
        if (child.hasAttribute('data-shell-bottom')) continue
        if (child.hasAttribute('data-shell-overlay')) continue
        if (child.hasAttribute('data-shell-leading')) continue
        return child
      }
      return null
    }

     function mainPanelOpen() {
      if (passMemo !== null && passMemo.pageKnown) return passMemo.page
      const slot = document.querySelector('[data-slot="main"]')
      let open = false
      if (slot !== null) {
        for (const child of slot.children) {
          if (child.getAttribute('data-slot') === 'main.conversation') continue
          open = true
          break
        }
      }
      if (passMemo !== null) {
        passMemo.page = open
        passMemo.pageKnown = true
      }
      return open
    }

     function composerEditor(box) {
      const key = Object.keys(box).find((name) => name.startsWith('__reactFiber$'))
      if (key === undefined) return null
      let fiber = box[key]
      for (let depth = 0; fiber && depth < 24; depth += 1, fiber = fiber.return) {
        const props = fiber.memoizedProps
        if (props && props.editor && typeof props.editor.setRootElement === 'function') return props.editor
      }
      return null
    }

     function healComposer() {
           const column = (movedColumn !== null && movedColumn.isConnected) ? movedColumn : findColumn()
      if (column === null || !column.isConnected) return false
      const sessionId = columnSession(column) ?? selectedSession()
      if (sessionId === null) return false
      let changed = false
      const seat = column.querySelector('[data-composer-seat]')
      const box = seat === null
        ? null
        : [...seat.querySelectorAll('[contenteditable]')].find((el) => el.getAttribute('contenteditable') !== 'false') ?? null
      if (box !== null) {
        const editor = composerEditor(box)
        if (editor !== null) {
          let root = box
          try {
            root = editor.getRootElement()
          } catch {
            root = box
          }
          if (root !== box) {
            try {
              editor.setRootElement(box)
              changed = true
            } catch (error) {
              report('[conversation-float] could not re-attach the composer:', error)
            }
          }
        }
      }
      try {
        if (guardDraftWriter(sessionId)) changed = true
      } catch (error) {
        report('[conversation-float] could not restore the draft writer:', error)
      }
      return changed
    }

     const liveDraftWriters = new Map()

     function compatReport() {
      const column = findColumn()
      const seat = (column ?? document).querySelector('[data-composer-seat]')
      const box = seat === null
        ? null
        : [...seat.querySelectorAll('[contenteditable]')].find((el) => el.getAttribute('contenteditable') !== 'false') ?? null
      const editor = box === null ? null : composerEditor(box)
      let shellOk = false
      try {
        const conversation = typeof ctxRef?.get === 'function' ? ctxRef.get('conversation') : null
        const id = columnSession(column ?? document.body) ?? selectedSession()
        const shell = id === null || conversation === null || conversation === undefined ? null : conversation.input?.shell?.(id)
        shellOk = shell !== null && shell !== undefined && typeof shell.bindDraftPersistence === 'function'
      } catch {
        shellOk = false
      }
      return {
        fiberEditor: editor !== null,
        setRootElement: editor !== null && typeof editor.setRootElement === 'function',
        draftShell: shellOk,
      }
    }

     function draftShellOf(sessionId) {
      try {
        const conversation = typeof ctxRef?.get === 'function' ? ctxRef.get('conversation') : null
        const shell = conversation === null || conversation === undefined
          ? null
          : conversation.input?.shell?.(sessionId)
        return shell !== null && shell !== undefined && typeof shell.bindDraftPersistence === 'function' ? shell : null
      } catch (error) {
        return null
      }
    }

     function guardDraftWriter(sessionId) {
      const shell = draftShellOf(sessionId)
      if (shell === null) return false
      const current = shell.persistDraft
      const known = liveDraftWriters.get(sessionId)
      if (current !== undefined && current !== null) {
        if (known === undefined || known.shell !== shell) {
          liveDraftWriters.set(sessionId, { shell, write: current })
          capSessionMap(liveDraftWriters)
        }
        return false
      }
      if (known === undefined || known.shell !== shell) return false
      try {
        shell.persistDraft = known.write
      } catch (error) {
        return false
      }
      return true
    }

     function healComposerSoon() {
      const heal = () => {
        try { healComposer() } catch (error) { report('[conversation-float] composer heal failed:', error) }
      }
      heal()
           const box = liveComposerBox()
      if (box === null) return
      untilFrame(() => {
        heal()
        return editorAttachedTo(box)
      }, null, 1200)
    }

     function liveComposerBox() {
      const column = (movedColumn !== null && movedColumn.isConnected) ? movedColumn : findColumn()
      const root = column ?? document
      const seat = root.querySelector('[data-composer-seat]')
      if (seat === null) return null
      return [...seat.querySelectorAll('[contenteditable]')]
        .find((el) => el.getAttribute('contenteditable') !== 'false') ?? null
    }

     function editorAttachedTo(box) {
      if (box === null) return false
      const editor = composerEditor(box)
      if (editor === null) return false
      try { return editor.getRootElement() === box } catch { return false }
    }

     function markDetach(where) {
      try {
        const box = window.__dshFloatDetach ?? (window.__dshFloatDetach = { seat: 0, center: 0, fallback: 0, nowhere: 0, disconnected: 0, calls: 0 })
        box.calls += 1
        box[where] = (box[where] ?? 0) + 1
      } catch {   }
    }

    function detachColumn() {
      const column = movedColumn
      const home = movedFrom
      if (column !== null) column.removeAttribute(COLUMN_ATTR)
      movedColumn = null
      movedFrom = null
      notifyState()
      for (const el of document.querySelectorAll(`[${OWN_FLOAT_ATTR}]`)) el.removeAttribute(OWN_FLOAT_ATTR)
       if (chromeless) setChromeless(false)
      if (column === null) return
      noteColumnMoved()
      column.style.width = ''
      column.style.height = ''
      column.style.minWidth = ''
      column.style.minHeight = ''
      column.style.overflow = ''
         if (!column.isConnected) {
        markDetach('disconnected')
                 if (scanColumn() === null) {
          const seat = homeSeat(home)
          if (seat !== null) {
            markDetach('rescued')
            seat.parent.insertBefore(column, seat.before)
          }
        }
        return
      }
      const seat = homeSeat(home)
      if (seat !== null) {
        markDetach('seat')
        seat.parent.insertBefore(column, seat.before)
        return
      }
        const center = currentCenter()
      if (center !== null) {
        markDetach('center')
        center.appendChild(column)
        return
      }
        const frame = document.querySelector('[data-shell-overlay]')?.parentElement ?? null
      if (frame !== null) {
        markDetach('fallback')
        frame.insertBefore(column, frame.querySelector(':scope > [data-rightbar-col]'))
        return
      }
      markDetach('nowhere')
    }

     function dockedHosts() {
      const hosts = []
      for (const host of document.querySelectorAll(`[data-sidebar-right-tab] [${BODY_ATTR}]`)) {
         if (host.closest(`[${FLOAT_ATTR}]`) === null) hosts.push(host)
      }
      return hosts
    }

     function hostOnScreen(host) {
      if (!host.isConnected) return false
      const box = host.getBoundingClientRect()
      return box.width > 0 && box.height > 0
    }

     function columnSession(column) {
      const mark = column.querySelector('[data-conversation-session]')
      return mark === null ? null : mark.getAttribute('data-conversation-session')
    }

     function hostSession(host) {
      const owner = host.closest('[data-sidebar-right-session]')
      return owner === null ? null : owner.getAttribute('data-sidebar-right-session')
    }

     function floatOwnerSession(panel) {
      const owner = panel.closest('[data-sidebar-right-session]')
      return owner === null ? null : owner.getAttribute('data-sidebar-right-session')
    }

     function panelVisible(panel) {
      if (!panel.isConnected) return false
      if (panel.closest('[hidden], [aria-hidden="true"]') !== null) return false
      const box = panel.getBoundingClientRect()
      return box.width > 0 && box.height > 0
    }

     function floatHostsSession(panel, session) {
      const owner = floatOwnerSession(panel)
      return owner === null || session === null || owner === session
    }

     let columnOrphanedAt = 0
     let lastSession = null
     function liveSession() {
          if (passMemo !== null && passMemo.liveKnown) return passMemo.live
      const column = findColumn()
      let answer = null
      const shown = column === null ? null : columnSession(column)
      if (shown !== null) {
        answer = shown
      } else {
          const docked = dockedBodySession()
             const selected = docked === null && mainPanelOpen() ? selectedSession() : null
        answer = docked !== null ? docked : (selected ?? lastSession)
      }
      if (answer !== null) lastSession = answer
      if (passMemo !== null) {
        passMemo.live = answer
        passMemo.liveKnown = true
      }
      return answer
    }

     let kickScheduled = false
     function kickLayout(frames = 2) {
      if (kickScheduled) return
      kickScheduled = true
      const run = () => {
        kickScheduled = false
        notifyLayout()
      }
         if (frames >= 2) window.requestAnimationFrame(() => window.requestAnimationFrame(run))
      else window.requestAnimationFrame(run)
    }

     let followingSelection = false
     let followStop = null
     let followToken = 0
    function followSelection() {
      if (followingSelection) return
      let selection = null
      try {
        const workspace = typeof ctxRef?.get === 'function' ? ctxRef.get('uiWorkspace') : null
        selection = workspace === null || workspace === undefined ? null : workspace.selection ?? null
      } catch (error) {
        return
      }
      if (selection === null || typeof selection.subscribe !== 'function') return
      followingSelection = true
      followToken += 1
      const token = followToken
      try {
           const stop = selection.subscribe(() => {
             if (token !== followToken) return
             kickLayout()
           })
           followStop = typeof stop === 'function' ? stop : null
      } catch (error) {
        followingSelection = false
        report('[conversation-float] could not follow the current Session:', error)
      }
    }

    function stopFollowing() {
      const stop = followStop
      followStop = null
      followingSelection = false
      followToken += 1
      if (typeof stop === 'function') {
        try { stop() } catch {   }
      }
    }

     function selectedSession() {
      try {
        const workspace = typeof ctxRef?.get === 'function' ? ctxRef.get('uiWorkspace') : null
        const snapshot = workspace === null || workspace === undefined ? null : workspace.selection?.getSnapshot?.()
        const id = snapshot?.sessionId
        return typeof id === 'string' && id !== '' ? id : null
      } catch (error) {
        return null
      }
    }

     function hostForSession(sessionId) {
      if (sessionId === null) return null
      const win = windows.get(sessionId)
      if (win !== undefined) return win.body
      for (const host of dockedHosts()) {
        if (host.closest(`[${FLOAT_ATTR}]`) !== null) continue
        if (!hostOnScreen(host)) continue
        const owner = hostSession(host)
        if (owner === null || owner === sessionId) return host
      }
      return null
    }

     function handOffColumn(sessionId) {
      const host = hostForSession(sessionId)
      if (host !== null) {
        if (movedColumn !== null && host.contains(movedColumn)) return false
        try {
          attachColumn(host, movedColumn !== null)
        } catch (error) {
          report('[conversation-float] could not hand the conversation over:', error)
        }
        return true
      }
      detachColumn(true)
      return true
    }

     function reconcileLiveColumn() {
      const column = movedColumn
      if (column === null) {
        columnOrphanedAt = 0
        return false
      }
      if (!column.isConnected) {
           if (scanColumn() !== null) {
          columnOrphanedAt = 0
          forgetColumn(column, false)
          return true
        }
           if (columnOrphanedAt === 0) {
          columnOrphanedAt = Date.now()
          return false
        }
        if (Date.now() - columnOrphanedAt < 700) return false
        columnOrphanedAt = 0
        detachColumn(true)
        return true
      }
      columnOrphanedAt = 0
      if (column.closest(`[${WINDOW_ATTR}]`) !== null) return false
      if (column.closest(`[${FLOAT_ATTR}]`) !== null) return false
      const page = column.closest('[data-sidebar-right-session]')
      if (page === null) return false
      const owner = page.getAttribute('data-sidebar-right-session')
      const live = selectedSession() ?? dockedBodySession()
      if (live === null || owner === null || owner === live) return false
         if (!knownSession(owner) || !knownSession(live)) return false
      const fresh = scanColumn()
      if (fresh !== null && fresh !== column) {
        forgetColumn(column, true)
        return true
      }
        handOffColumn(live)
      return true
    }

     function knownSession(id) {
      try {
        const byId = sessions?.list?.getSnapshot?.()?.byId
        if (byId === undefined || byId === null) return true
        return Object.prototype.hasOwnProperty.call(byId, id)
      } catch (error) {
        return true
      }
    }

     function forgetColumn(column, discardDom) {
      if (movedColumn === column) {
        movedColumn = null
        movedFrom = null
      }
      if (column === null) return
      column.removeAttribute(COLUMN_ATTR)
      column.style.width = ''
      column.style.height = ''
      column.style.minWidth = ''
      column.style.minHeight = ''
      column.style.overflow = ''
      if (discardDom && column.isConnected && column.closest(`[${BODY_ATTR}]`) !== null) column.remove()
      noteColumnMoved()
       if (passMemo !== null) {
        passMemo.columnKnown = false
        passMemo.liveKnown = false
      }
      notifyState()
    }

     function dockedBodySession() {
      for (const host of document.querySelectorAll(`[${BODY_ATTR}]`)) {
        if (host.closest(`[${FLOAT_ATTR}]`) !== null) continue
        if (!hostOnScreen(host)) continue
        const owner = hostSession(host)
        if (owner !== null) return owner
      }
      return null
    }

     function chromeTargets() {
      const overlay = document.querySelector('[data-shell-overlay]')
      const frame = overlay === null ? null : overlay.parentElement
      if (frame === null) return []
      const floatEl = floatPanel()
      const hidden = []
       const walk = (el) => {
        if (floatEl !== null && (el === floatEl || el.contains(floatEl))) {
          if (el === floatEl) return
          for (const kid of Array.from(el.children)) walk(kid)
          return
        }
        hidden.push(el)
      }
      for (const el of Array.from(frame.children)) {
        if (el === overlay) continue
        walk(el)
      }
      return hidden
    }

     function entryTitle() {
      const sessionId = liveSession()
      const win = sessionId === null ? undefined : windows.get(sessionId)
      if (win === undefined || win.el.hidden) return t('floatTitle')
      return chromeless ? t('showDsh') : t('hideDsh')
    }

    function setChromeless(next) {
      if (next) {
           if (floatPanel() === null && windows.size === 0) {
          pendingChromeless = true
          return
        }
      }
      pendingChromeless = false
      chromeless = next
      notifyState()
      const targets = chromeTargets()
      if (next) {
        for (const el of targets) el.setAttribute(CHROME_ATTR, '')
      } else {
        for (const el of document.querySelectorAll(`[${CHROME_ATTR}]`)) el.removeAttribute(CHROME_ATTR)
      }
      try {
        const button = document.querySelector(`[${ANCHOR_ATTR}]`)
        if (button !== null) button.title = entryTitle()
      } catch {
       }
    }

     function revealChrome() {
      setChromeless(false)
    }

     function applyChromeSnapshot(saved) {
      if (saved === null || saved === undefined) return true
      let matched = true
      const wantRight = saved.rightExpanded
      const wantLeft = saved.leftCollapsed
         try {
        const right = rightExpanded()
          if (right !== null && wantRight !== null && right !== (wantRight === true)) {
          matched = false
          sidebarRight?.toggleExpanded?.()
        }
      } catch (error) {
        report('[conversation-float] could not restore the right sidebar:', error)
      }
      try {
        if (wantLeft !== null && wantLeft !== leftCollapsed()) {
          matched = false
          layout?.toggleSidebar?.()
        }
      } catch (error) {
        report('[conversation-float] could not restore the left sidebar:', error)
      }
      return matched
    }

    function leftCollapsed() {
        const overlay = document.querySelector('[data-shell-overlay]')
      const frame = overlay === null ? null : overlay.parentElement
      const sidebar = frame === null ? null : frame.firstElementChild
      if (sidebar !== null) {
        const width = sidebar.getBoundingClientRect().width
        if (width > 0) return width < 120
      }
      return document.querySelector('[data-sidebar-collapsed="true"]') !== null
    }

    function rightExpanded() {
      try {
        return sidebarRight?.isExpanded?.() ?? null
      } catch {
        return null
      }
    }

     function chromeNow() {
      return { leftCollapsed: leftCollapsed(), rightExpanded: rightExpanded() }
    }

     function applyChromeTarget(target) {
           let attempts = 0
      let seen = null
      let stable = 0
      const apply = () => {
        if (chromeMatches(target)) return true
        attempts += 1
        if (attempts > 3) return true
        applyChromeSnapshot(target)
        return false
      }
      if (apply()) return
      chromeApplyStop = untilFrame(() => {
        if (chromeMatches(target)) return true
        const now = JSON.stringify(chromeNow())
        if (now === seen) stable += 1
        else { seen = now; stable = 0 }
        return stable >= 3 && apply()
      }, null, 3000)
    }

     function chromeMatches(target) {
      if (target === null || target === undefined) return true
      const now = chromeNow()
      const wantRight = target.rightExpanded
      const wantLeft = target.leftCollapsed
      const rightOk = wantRight === null || wantRight === undefined ? true : now.rightExpanded === (wantRight === true)
      const leftOk = wantLeft === null || wantLeft === undefined ? true : now.leftCollapsed === wantLeft
      return rightOk && leftOk
    }

      function openFloatAtDefault() {
      const sessionId = liveSession()
      if (sessionId === null) return
      invokedThisRun.add(sessionId)
      if (tabIdFor(sessionId) !== null) {
           if (floatPanel() === null) {
            closeTabFor(sessionId)
               queueMicrotask(() => {
            try {
              sidebarRight?.openResource(CHAT_ADDRESS, { kind: CHAT_KIND, destination: 'float' })
            } catch (error) {
              report('[conversation-float] could not open the floating tab:', error)
            }
          })
          notifyState()
          return
        }
        showWindow(sessionId)
        notifyState()
        return
      }
      try {
        sidebarRight?.openResource(CHAT_ADDRESS, { kind: CHAT_KIND, destination: 'float' })
      } catch (error) {
        report('[conversation-float] could not open the floating tab:', error)
      }
      notifyState()
    }

     function openFloating() {
      const sessionId = liveSession()
      if (sessionId === null) return
      if (windows.has(sessionId)) {
        showWindow(sessionId)
        notifyState()
        return
      }
      openFloatAtDefault()
    }

     function sessionTitle(id) {
      if (id === null) return null
      try {
        const title = sessions?.list?.getSnapshot?.()?.byId?.[id]?.title
        return typeof title === 'string' && title.trim() !== '' ? title.trim() : null
      } catch {
        return null
      }
    }

     function closeFloat() {
      const sessionId = liveSession()
      if (sessionId === null) return false
      closeWindow(sessionId)
      return true
    }

     function bands() {
      const width = window.innerWidth
      const height = window.innerHeight
      const dockable = !mainPanelOpen()
         if (chromeless) return thirds(width, height, dockable)
      const overlay = document.querySelector('[data-shell-overlay]')
      const frame = overlay === null ? null : overlay.parentElement
      let left = 0
      let right = dockable ? 0 : null
      if (frame !== null) {
        const sidebar = frame.firstElementChild
        if (sidebar !== null) left = Math.round(sidebar.getBoundingClientRect().right)
        if (right !== null) {
          const rightCol = frame.querySelector('[data-rightbar-col]')
          if (rightCol !== null) right = Math.round(rightCol.getBoundingClientRect().left)
        }
      }
         if (right !== null && right >= width - 1) right = Math.round((width * 2) / 3)
          const edge = right === null ? width : right
      const sane = left >= 0 && edge > left + 80 && edge <= width + 1
      if (!sane) {
        if (lastBand !== null && (lastBand.right === null) === (right === null)) return { ...lastBand, width, height }
        return thirds(width, height, dockable)
      }
        lastBand = { left: Math.max(left, 96), right, width, height }
      return lastBand
    }

     function thirds(width, height, dockable) {
      return {
        left: Math.round(width / 3),
        right: dockable ? Math.round((width * 2) / 3) : null,
        width,
        height,
      }
    }
    function zoneAt(x, band) {
      if (x <= band.left) return 'left'
      if (band.right !== null && x >= band.right) return 'right'
      return 'center'
    }

     function zoneLabel(zone) {
      if (zone === 'left') return t('stow')
      if (zone === 'right') return t('dock')
      return t('center')
    }

     function previewLabel(zone, own) {
      const label = zoneLabel(zone)
      return own ? label : t('toMain') + label
    }

    function previewRect(zone, band) {
      if (zone === 'left') return [0, 0, band.left, band.height]
        const edge = band.right === null ? band.width : band.right
      if (zone === 'right') return [edge, 0, band.width - edge, band.height]
      return [band.left, 0, edge - band.left, band.height]
    }

     function showPreview(zone, band, own = true) {
      if (preview === null) {
        const el = document.createElement('div')
        el.className = 'dsw-preview'
        const label = document.createElement('span')
        label.className = 'dsw-preview-label'
        el.appendChild(label)
        document.body.appendChild(el)
        preview = { el, label, zone: null, own: true }
      }
        if (preview.zone === zone && preview.own === own) return
          preview.el.style.zIndex = String(Math.min(windowZ + 10, 950))
      if (preview.el.style.display === 'none') preview.el.style.display = ''
      preview.zone = zone
      preview.own = own
      const [left, top, width, height] = previewRect(zone, band)
      preview.el.style.transform = `translate3d(${left}px, ${top}px, 0)`
      preview.el.style.width = `${width}px`
      preview.el.style.height = `${height}px`
      preview.label.textContent = previewLabel(zone, own)
    }

    function hidePreview() {
         if (preview === null) return
      preview.zone = null
      preview.el.style.display = 'none'
    }

     function floatPanel() {
      const column = movedColumn
      const fromColumn = column === null ? null : column.closest(`[${FLOAT_ATTR}]`)
      if (fromColumn !== null) return fromColumn
          const showing = liveSession()
      for (const el of document.querySelectorAll(`[${FLOAT_ATTR}]`)) {
        if (el.closest('[hidden], [aria-hidden="true"]') !== null) continue
        const owner = floatOwnerSession(el)
        if (owner !== null && showing !== null && owner !== showing) continue
        return el
      }
      return null
    }

     function flushPendingMinimise() {
      if (!pendingMinimise) return false
      const panel = floatPanel()
      if (panel === null) return false
       if (!floatHostsSession(panel, liveSession())) return false
      pendingMinimise = false
      pendingChromeless = false
         const shown = liveSession()
      if (shown === null || !windows.has(shown)) return false
      hideWindow(shown)
      if (chromeless) revealChrome()
      notifyState()
      return true
    }

     function closeTabFor(sessionId) {
      const id = tabIdFor(sessionId)
      if (id === null) return false
      try {
        if (typeof sidebarRight?.closeIn === 'function') sidebarRight.closeIn(sessionId, id)
        else sidebarRight?.hide?.(id)
        return true
      } catch (error) {
        report('[conversation-float] could not close the tab:', error)
        return false
      }
    }

     function stowLiveConversation() {
      const shown = liveSession()
      if (shown !== null && windows.has(shown)) {
        hideWindow(shown)
        notifyState()
      } else if (floatPanel() !== null) {
         closeFloat()
      } else {
          pendingMinimise = true
        openFloating()
      }
        if (chromeless) revealChrome()
    }

    function drop(zone) {
      if (zone === 'right' && mainPanelOpen()) zone = 'centre'
      if (zone === 'right') {
        const shown = liveSession()
        if (shown === null) return
        invokedThisRun.add(shown)
        const transiting = movedColumn
        if (transiting !== null) transiting.setAttribute(TRANSIT_ATTR, '')
        const clearTransit = () => {
          if (transiting !== null) transiting.removeAttribute(TRANSIT_ATTR)
        }
        try {
          sidebarRight?.openResource(CHAT_ADDRESS, { kind: CHAT_KIND, destination: 'sidebar' })
        } catch (error) {
          clearTransit()
          report('[conversation-float] could not dock to the right sidebar:', error)
          return
        }
        kickLayout(1)
        untilFrame(
          () => {
            const column = movedColumn
            if (column === null) return true
            return column.closest('[data-rightbar-col]') !== null
          },
          () => {
            clearTransit()
            const win = windows.get(shown)
            if (win === undefined) return
            if (movedColumn !== null && win.el.contains(movedColumn)) return
            destroyWindow(shown)
          },
          1200,
          clearTransit,
        )
        return
      }
      if (zone === 'left') {
        stowLiveConversation()
        return
      }
      revealChrome()
      closeFloat()
    }

     function conversationInLeftbar() {
      const shown = liveSession()
      if (shown === null) return false
      const win = windows.get(shown)
      return win !== undefined && win.el.hidden
    }

     function conversationInRightbar() {
      const column = movedColumn ?? findColumn()
      if (column === null) return false
      if (column.closest(`[${FLOAT_ATTR}]`) !== null) return false
      return column.closest('[data-rightbar-col]') !== null
    }

     function moveConversationRight() {
      drop('right')
    }

     function moveConversationLeft() {
      stowLiveConversation()
    }

     function trackPanelDrag(container, sessionId) {
      let down = null
      let band = null
      let root = null
      let frame = 0
      let pending = null
       const draggingMain = () => sessionId === null || sessionId === liveSession()
       let hovered = null
       let drawn = null
       let judging = false
      let judgeTimer = 0
       const SLOP = 10

       const floatRoot = () => {
        if (root !== null && root.isConnected) return root
          root = container.isConnected ? container.closest(`[${FLOAT_ATTR}], [${WINDOW_ATTR}]`) : null
        return root
      }

      const stopJudge = () => {
        if (judgeTimer === 0) return
        window.clearTimeout(judgeTimer)
        judgeTimer = 0
      }

       const paint = () => {
        if (!judging || drawn === hovered) return
        drawn = hovered
        if (drawn === null) hidePreview()
        else showPreview(drawn, band, draggingMain())
      }

      const onDown = (event) => {
        if (event.button !== 0) return
        const panel = floatRoot()
        if (panel === null) {
          down = null
          return
        }
            const target = event.target
        const path = typeof event.composedPath === 'function' ? event.composedPath() : []
        const onPanel = path.includes(panel) || (target instanceof Node && panel.contains(target))
        if (!onPanel) {
          down = null
          return
        }
           const grip = panel.querySelector('[' + WINDOW_GRIP_ATTR + ']')
        if (grip === null || !(target instanceof Node) || !grip.contains(target)) {
          down = null
          return
        }
        if (target instanceof Element && target.closest('button') !== null) {
          down = null
          return
        }
          if (movedColumn !== null && target instanceof Node && movedColumn.contains(target)) {
          down = null
          return
        }
        down = { x: event.clientX, y: event.clientY, lastX: event.clientX, lastY: event.clientY, moved: false, at: performance.now() }
         band = bands()
        hovered = null
        drawn = null
        judging = false
        armJudge()
      }

       const armJudge = () => {
        stopJudge()
        judgeTimer = window.setTimeout(() => {
          judgeTimer = 0
          if (down === null) return
            const stillFor = performance.now() - (down.movedAt ?? down.at)
          if (stillFor < DWELL_MS - 40) {
            armJudge()
            return
          }
          judging = true
            try { floatRoot()?.setAttribute(ARMED_ATTR, '') } catch {   }
            if (hovered === null) hovered = zoneAt(down.lastX ?? down.x, band)
          paint()
        }, DWELL_MS)
      }

       const flush = () => {
        frame = 0
        const event = pending
        pending = null
        if (event === null || down === null) return
        down.lastX = event.clientX
        down.lastY = event.clientY
        const dx = event.clientX - down.x
        const dy = event.clientY - down.y
        if (dx * dx + dy * dy > SLOP * SLOP) {
          down.moved = true
          down.movedAt = performance.now()
          if (!judging) {
             down.x = event.clientX
            down.y = event.clientY
            armJudge()
          }
        }
        hovered = zoneAt(event.clientX, band)
        paint()
      }

      const onMove = (event) => {
        if (down === null) return
        pending = event
        if (frame !== 0) return
        frame = window.requestAnimationFrame(flush)
      }

      const settle = () => {
        if (frame !== 0) {
          window.cancelAnimationFrame(frame)
          frame = 0
        }
        if (pending !== null) flush()
        stopJudge()
        const target = judging ? hovered : null
        try { floatRoot()?.removeAttribute(ARMED_ATTR) } catch {   }
        down = null
        band = null
        pending = null
        hovered = null
        drawn = null
        judging = false
        hidePreview()
        return { target }
      }

      const onUp = () => {
        if (down === null) return
        const result = settle()
        if (result.target !== null) drop(result.target)
      }

      const onCancel = () => {
        if (down === null) return
        settle()
      }

            const touchPoint = (event) => {
        const touch = (event.touches && event.touches[0]) || (event.changedTouches && event.changedTouches[0])
        if (touch === undefined) return null
        return { button: 0, clientX: touch.clientX, clientY: touch.clientY, target: event.target, composedPath: () => event.composedPath?.() ?? [] }
      }
      const onTouchDown = (event) => {
        const point = touchPoint(event)
        if (point !== null) onDown(point)
      }
      const onTouchMove = (event) => {
        const point = touchPoint(event)
        if (point !== null) onMove(point)
      }
      const onTouchUp = (event) => {
        const point = touchPoint(event)
        if (point !== null) onUp(point)
      }
      const pairs = [
        ['pointerdown', onDown],
        ['pointermove', onMove],
        ['pointerup', onUp],
        ['pointercancel', onCancel],
        ['mousedown', onDown],
        ['mousemove', onMove],
        ['mouseup', onUp],
        ['touchstart', onTouchDown],
        ['touchmove', onTouchMove],
        ['touchend', onTouchUp],
        ['touchcancel', onCancel],
      ]
      for (const [name, handler] of pairs) window.addEventListener(name, handler, { capture: true, passive: name !== 'touchmove' })
         const onWindowBlur = (event) => {
        if (event.target === window || event.target === document) onCancel()
      }
      window.addEventListener('blur', onWindowBlur)
      return () => {
        for (const [name, handler] of pairs) window.removeEventListener(name, handler, true)
        window.removeEventListener('blur', onWindowBlur)
        onCancel()
      }
    }

    let ctxRef = null

     const WINDOW_ATTR = 'data-dsh-conversation-float-window'
    const WINDOW_BODY_ATTR = 'data-dsh-conversation-float-window-body'
    const WINDOW_GRIP_ATTR = 'data-dsh-conversation-float-window-grip'
    const WINDOW_RESIZE_ATTR = 'data-dsh-conversation-float-window-resize'
    const WINDOW_SCROLLBAR_ATTR = 'data-dsh-conversation-float-window-scrollbar'
    const WINDOW_SCROLLBAR_THUMB_ATTR = 'data-dsh-conversation-float-window-scrollbar-thumb'
    const WINDOW_TITLE_ATTR = 'data-dsh-conversation-float-window-title'
    const WINDOW_HIDE_PANE_ATTR = 'data-dsh-conversation-float-hide-pane'
     const windowRects = new Map()
     const contentEpochs = new Map()
    const epochListeners = new Set()

     function capSessionMap(map, limit = 64) {
      while (map.size > limit) {
        const oldest = map.keys().next()
        if (oldest.done === true) return
        map.delete(oldest.value)
      }
    }

    function bumpContentEpoch(sessionId) {
      if (sessionId === null) return
      contentEpochs.set(sessionId, (contentEpochs.get(sessionId) ?? 0) + 1)
      capSessionMap(contentEpochs)
      for (const listener of [...epochListeners]) {
        try { listener(sessionId) } catch {   }
      }
    }

     const windows = new Map()
     const invokedThisRun = new Set()
     let windowZ = 700
    const WINDOW_Z_TOP = 900

    const GROUP_MENU_ATTR = 'data-dsh-conversation-float-group-menu'
    const GROUP_EDGE_ATTR = 'data-dsh-conversation-float-group-edge'
    const GROUP_CELL_ATTR = 'data-dsh-conversation-float-group-cell'
    const GROUP_HOLD_ATTR = 'data-dsh-conversation-float-group-held'
    const GROUP_BUTTON_ATTR = 'data-dsh-conversation-float-group-button'
    const GROUP_MIN = 220
    const GROUP_TITLE_MAX = 16

    let group = null
    let groupMenu = null
    let groupEdges = null
    let groupCloseTimer = null
    let groupNotice = ''
    let groupNoticeTimer = null

    function ensureGroup() {
      if (group === null) group = { mode: 'halves', x: 0.5, y: 0.5, seats: new Map() }
      return group
    }

    function groupSeat(sessionId) {
      if (group === null || sessionId === null) return null
      return group.seats.get(sessionId) ?? null
    }

    function groupTitleOf(sessionId) {
      const raw = sessionTitle(sessionId) ?? t('floatTitle')
      const chars = Array.from(raw)
      return chars.length > GROUP_TITLE_MAX ? chars.slice(0, GROUP_TITLE_MAX - 1).join('') + '…' : raw
    }

    function groupCellOwner(cell) {
      if (group === null) return null
      for (const [sessionId, seat] of group.seats) {
        if (seat.cells.includes(cell)) return sessionId
      }
      return null
    }

    function groupCellsOf(mode, cellId) {
      if (mode === 'halves') return cellId === 'l' ? ['tl', 'bl'] : ['tr', 'br']
      return [cellId]
    }

    function groupTargetSession() {
      const top = topWindow()
      if (top !== null) return top
      const live = liveSession()
      return live !== null && windows.has(live) ? live : null
    }

    function groupCellState(mode, cellId, mine = groupTargetSession()) {
      const cells = groupCellsOf(mode, cellId)
      let owner = null
      let foreign = false
      let heldMine = false
      for (const cell of cells) {
        const held = groupCellOwner(cell)
        if (held === null) continue
        if (owner === null) owner = held
        if (held === mine) heldMine = true
        else foreign = true
      }
      return {
        cells,
        owner,
        mine,
        self: heldMine,
        free: !foreign,
      }
    }

    function groupArea() {
      const top = windowTopInset()
      const width = Math.max(240, window.innerWidth)
      const height = Math.max(GROUP_MIN, window.innerHeight - top)
      return { x: 0, y: Math.round(top), width, height }
    }

    function groupLayout() {
      const area = groupArea()
      const group0 = ensureGroup()
      const minX = Math.min(GROUP_MIN, Math.max(120, Math.floor(area.width / 2)))
      const minY = Math.min(GROUP_MIN, Math.max(120, Math.floor(area.height / 2)))
      const wantedX = area.x + Math.round(area.width * group0.x)
      const wantedY = area.y + Math.round(area.height * group0.y)
      const splitX = Math.max(area.x + minX, Math.min(wantedX, area.x + area.width - minX))
      const splitY = Math.max(area.y + minY, Math.min(wantedY, area.y + area.height - minY))
      return {
        area, splitX, splitY, minX, minY,
        halves: {
          l: { x: area.x, y: area.y, width: splitX - area.x, height: area.height },
          r: { x: splitX, y: area.y, width: area.x + area.width - splitX, height: area.height },
        },
        quad: {
          tl: { x: area.x, y: area.y, width: splitX - area.x, height: splitY - area.y },
          tr: { x: splitX, y: area.y, width: area.x + area.width - splitX, height: splitY - area.y },
          bl: { x: area.x, y: splitY, width: splitX - area.x, height: area.y + area.height - splitY },
          br: { x: splitX, y: splitY, width: area.x + area.width - splitX, height: area.y + area.height - splitY },
        },
      }
    }

    function groupSeatRect(seat, laid) {
      if (ensureGroup().mode === 'halves') {
        return laid.halves[seat.cells[0] === 'tl' || seat.cells[0] === 'bl' ? 'l' : 'r']
      }
      return laid.quad[seat.cells[0]]
    }

    function releaseGroupSeat(sessionId) {
      if (group === null || sessionId === null) return false
      if (!group.seats.has(sessionId)) return false
      group.seats.delete(sessionId)
      if (group.seats.size === 0) {
        group.x = 0.5
        group.y = 0.5
      }
      const win = windows.get(sessionId)
      if (win !== undefined) {
        win.groupHeld = false
        win.el.removeAttribute(GROUP_HOLD_ATTR)
        win.el.style.minWidth = ''
        win.el.style.minHeight = ''
      }
      if (groupMenu !== null && !groupMenu.el.hidden) renderGroupMenu(groupMenu)
      syncGroupEdges()
      return true
    }

    function reflowGroupMode(mode) {
      const g = ensureGroup()
      if (g.mode === mode) return true
      if (mode === 'halves') {
        const columns = new Set()
        for (const seat of g.seats.values()) {
          const left = seat.cells.some((cell) => cell === 'tl' || cell === 'bl')
          const column = left ? 'l' : 'r'
          if (columns.has(column)) return false
          columns.add(column)
        }
        for (const seat of g.seats.values()) {
          const left = seat.cells.some((cell) => cell === 'tl' || cell === 'bl')
          seat.cells = left ? ['tl', 'bl'] : ['tr', 'br']
        }
      } else {
        for (const seat of g.seats.values()) {
          const cell = seat.cells.find((id) => id === 'tl' || id === 'bl') ?? seat.cells[0]
          seat.cells = [cell]
        }
      }
      g.mode = mode
      return true
    }

    function applyGroupLayout(precomputed = null) {
      if (group === null || group.seats.size === 0) {
        syncGroupEdges(precomputed)
        return false
      }
      const laid = precomputed === null ? groupLayout() : precomputed
      for (const [sessionId, seat] of [...group.seats]) {
        const win = windows.get(sessionId)
        if (win === undefined) {
          group.seats.delete(sessionId)
          continue
        }
        const rect = groupSeatRect(seat, laid)
        if (win.groupHeld !== true) {
          win.groupHeld = true
          win.el.setAttribute(GROUP_HOLD_ATTR, '')
          win.el.style.minWidth = '0'
          win.el.style.minHeight = '0'
        }
        applyWindowRect(win, rect)
      }
      syncGroupEdges(laid)
      return true
    }

    function snapToGroupCell(mode, cellId, sessionId) {
      if (sessionId === null || !windows.has(sessionId)) return false
      const state = groupCellState(mode, cellId, sessionId)
      if (!state.free) return false
      const g = ensureGroup()
      if (g.mode !== mode && !reflowGroupMode(mode)) {
        flashGroupMenu(t('groupSwitchBlocked'))
        return false
      }
      g.seats.delete(sessionId)
      g.seats.set(sessionId, { cells: groupCellsOf(mode, cellId).slice() })
      showWindow(sessionId)
      applyGroupLayout()
      notifyState()
      return true
    }

    function groupEdgeActive(laid, axis) {
      if (group === null || group.seats.size === 0) return false
      if (group.mode === 'halves') return axis === 'v'
      const tl = groupCellOwner('tl') !== null
      const tr = groupCellOwner('tr') !== null
      const bl = groupCellOwner('bl') !== null
      const br = groupCellOwner('br') !== null
      if (axis === 'v') {
        if ((tl || bl) && (tr || br)) return true
        return (tl && bl) || (tr && br)
      }
      if ((tl || tr) && (bl || br)) return true
      return (tl && tr) || (bl && br)
    }

    function makeGroupEdge(axis) {
      const el = document.createElement('div')
      el.setAttribute(GROUP_EDGE_ATTR, axis)
      el.setAttribute('data-edge', axis)
      if (axis === 'v') {
        el.style.cssText = 'position:fixed;z-index:950;width:8px;cursor:col-resize;touch-action:none'
      } else {
        el.style.cssText = 'position:fixed;z-index:950;height:8px;cursor:row-resize;touch-action:none'
      }
      document.body.appendChild(el)
      let drag = null
      let frame = 0
      const flush = () => {
        frame = 0
        if (drag === null) return
        const dx = drag.axis === 'v' ? drag.targetX - drag.startX : 0
        const dy = drag.axis === 'h' ? drag.targetY - drag.startY : 0
        el.style.transform = dx === 0 && dy === 0
          ? ''
          : 'translate3d(' + dx + 'px,' + dy + 'px,0)'
      }
      el.addEventListener('pointerdown', (event) => {
        if (event.button !== 0 || group === null) return
        if (frame !== 0) {
          cancelAnimationFrame(frame)
          frame = 0
        }
        const laid = groupLayout()
        drag = {
          axis,
          area: laid.area,
          minX: laid.minX,
          minY: laid.minY,
          startX: laid.splitX,
          startY: laid.splitY,
          targetX: laid.splitX,
          targetY: laid.splitY,
          moved: false,
        }
        el.setAttribute('data-dragging', '')
        el.style.willChange = 'transform'
        try { el.setPointerCapture(event.pointerId) } catch {   }
        event.preventDefault()
        event.stopPropagation()
      })
      el.addEventListener('pointermove', (event) => {
        if (drag === null) return
        const { area, minX, minY } = drag
        if (drag.axis === 'v') {
          const x = Math.max(area.x + minX, Math.min(event.clientX, area.x + area.width - minX))
          drag.targetX = x
          ensureGroup().x = (x - area.x) / area.width
        } else {
          const y = Math.max(area.y + minY, Math.min(event.clientY, area.y + area.height - minY))
          drag.targetY = y
          ensureGroup().y = (y - area.y) / area.height
        }
        drag.moved = true
        if (frame === 0) frame = requestAnimationFrame(flush)
        event.preventDefault()
      })
      const stop = () => {
        if (frame !== 0) {
          cancelAnimationFrame(frame)
          frame = 0
        }
        if (drag === null) return
        const moved = drag.moved
        drag = null
        el.style.transform = ''
        el.style.willChange = ''
        el.removeAttribute('data-dragging')
        if (moved) applyGroupLayout()
      }
      el.addEventListener('pointerup', stop)
      el.addEventListener('pointercancel', stop)
      return { el }
    }

    function syncGroupEdges(precomputed = null) {
      if (group === null || group.seats.size === 0) {
        if (groupEdges !== null) {
          groupEdges.v.el.style.display = 'none'
          groupEdges.h.el.style.display = 'none'
        }
        return
      }
      const laid = precomputed === null ? groupLayout() : precomputed
      if (groupEdges === null) groupEdges = { v: makeGroupEdge('v'), h: makeGroupEdge('h') }
      const v = groupEdges.v.el
      v.style.display = groupEdgeActive(laid, 'v') ? '' : 'none'
      v.style.left = (laid.splitX - 4) + 'px'
      v.style.top = laid.area.y + 'px'
      v.style.height = laid.area.height + 'px'
      const hz = groupEdges.h.el
      hz.style.display = groupEdgeActive(laid, 'h') ? '' : 'none'
      hz.style.left = laid.area.x + 'px'
      hz.style.top = (laid.splitY - 4) + 'px'
      hz.style.width = laid.area.width + 'px'
    }

    function buildGroupMenu() {
      if (groupMenu !== null) return groupMenu
      const el = document.createElement('div')
      el.setAttribute(GROUP_MENU_ATTR, '')
      el.className = 'dsw-group-menu'
      el.hidden = true
      el.addEventListener('pointerdown', (event) => event.stopPropagation())
      el.addEventListener('pointerenter', () => cancelGroupClose())
      el.addEventListener('pointerleave', () => scheduleGroupClose())
      document.body.appendChild(el)
      groupMenu = { el, anchor: null, pinned: false, owner: null }
      return groupMenu
    }

    function renderGroupMenu(menu) {
      const el = menu.el
      const mine = menu.owner !== null ? menu.owner : groupTargetSession()
      el.textContent = ''
      const title = document.createElement('div')
      title.className = 'dsw-group-title'
      title.textContent = t('groupTitle')
      const hint = document.createElement('div')
      hint.className = 'dsw-group-hint'
      hint.textContent = groupNotice !== '' ? groupNotice : t('groupHint')
      el.appendChild(title)
      el.appendChild(hint)

      const makeCell = (mode, cellId, label) => {
        const state = groupCellState(mode, cellId, mine)
        const button = document.createElement('button')
        button.type = 'button'
        button.setAttribute(GROUP_CELL_ATTR, mode + ':' + cellId)
        const classes = ['dsw-group-cell']
        if (state.self && state.free) classes.push('is-self')
        else if (state.owner !== null) classes.push('is-owned')
        if (!state.free) classes.push('is-blocked')
        button.className = classes.join(' ')
        button.disabled = !state.free
        const fullName = state.owner === null ? '' : (sessionTitle(state.owner) ?? t('floatTitle'))
        const name = state.owner === null ? '' : groupTitleOf(state.owner)
        button.title = button.disabled ? t('groupBlocked') : fullName !== '' ? fullName : label
        const caption = document.createElement('span')
        caption.className = 'dsw-group-cell-label'
        caption.textContent = label
        button.appendChild(caption)
        if (name !== '') {
          const note = document.createElement('span')
          note.className = 'dsw-group-cell-note'
          note.textContent = name
          button.appendChild(note)
        }
        button.addEventListener('click', (event) => {
          event.stopPropagation()
          if (snapToGroupCell(mode, cellId, mine)) closeGroupMenu()
          else renderGroupMenu(menu)
        })
        return button
      }

      const section = (mode, labelKey, cells) => {
        const box = document.createElement('div')
        box.className = 'dsw-group-section'
        const heading = document.createElement('div')
        heading.className = 'dsw-group-section-title'
        heading.textContent = t(labelKey)
        const diagram = document.createElement('div')
        diagram.className = 'dsw-group-diagram'
        diagram.setAttribute('data-mode', mode)
        for (const [cellId, cellLabel] of cells) diagram.appendChild(makeCell(mode, cellId, cellLabel))
        box.appendChild(heading)
        box.appendChild(diagram)
        el.appendChild(box)
      }

      section('halves', 'groupHalves', [['l', t('groupLeft')], ['r', t('groupRight')]])
      section('quad', 'groupQuad', [
        ['tl', t('groupTL')], ['tr', t('groupTR')],
        ['bl', t('groupBL')], ['br', t('groupBR')],
      ])

      if (mine !== null && groupSeat(mine) !== null) {
        const release = document.createElement('button')
        release.type = 'button'
        release.className = 'dsw-group-release'
        release.textContent = t('groupRelease')
        release.addEventListener('click', (event) => {
          event.stopPropagation()
          releaseGroupSeat(mine)
          renderGroupMenu(menu)
        })
        el.appendChild(release)
      }
    }

    function positionGroupMenu(menu) {
      if (menu.anchor === null) return
      const anchor = menu.anchor.getBoundingClientRect()
      const box = menu.el.getBoundingClientRect()
      const gap = 6
      let left = anchor.right - box.width
      left = Math.max(8, Math.min(left, window.innerWidth - box.width - 8))
      let top = anchor.bottom + gap
      if (top + box.height > window.innerHeight - 8) top = Math.max(8, anchor.top - box.height - gap)
      menu.el.style.left = Math.round(left) + 'px'
      menu.el.style.top = Math.round(top) + 'px'
    }

    function openGroupMenu(anchor, pinned, owner = null) {
      const menu = buildGroupMenu()
      cancelGroupClose()
      menu.anchor = anchor
      menu.pinned = pinned === true
      menu.owner = owner
      groupNotice = ''
      renderGroupMenu(menu)
      menu.el.hidden = false
      positionGroupMenu(menu)
    }

    function closeGroupMenu() {
      cancelGroupClose()
      if (groupMenu === null) return
      groupMenu.pinned = false
      groupMenu.anchor = null
      groupMenu.owner = null
      groupMenu.el.hidden = true
      groupNotice = ''
    }

    function scheduleGroupClose() {
      if (groupMenu === null || groupMenu.pinned) return
      cancelGroupClose()
      groupCloseTimer = window.setTimeout(() => {
        groupCloseTimer = null
        if (groupMenu !== null && !groupMenu.pinned) closeGroupMenu()
      }, 260)
    }

    function cancelGroupClose() {
      if (groupCloseTimer === null) return
      window.clearTimeout(groupCloseTimer)
      groupCloseTimer = null
    }

    function flashGroupMenu(message) {
      groupNotice = message
      if (groupMenu !== null && !groupMenu.el.hidden) renderGroupMenu(groupMenu)
      if (groupNoticeTimer !== null) window.clearTimeout(groupNoticeTimer)
      groupNoticeTimer = window.setTimeout(() => {
        groupNoticeTimer = null
        groupNotice = ''
        if (groupMenu !== null && !groupMenu.el.hidden) renderGroupMenu(groupMenu)
      }, 1800)
    }

    function syncGroupMenu() {
      if (groupMenu === null || groupMenu.el.hidden) return
      renderGroupMenu(groupMenu)
      positionGroupMenu(groupMenu)
    }

    function groupGlyph() {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('viewBox', '0 0 16 16')
      svg.setAttribute('width', '16')
      svg.setAttribute('height', '16')
      svg.setAttribute('fill', 'none')
      svg.setAttribute('stroke', 'currentColor')
      svg.setAttribute('stroke-width', '1.4')
      svg.setAttribute('stroke-linejoin', 'round')
      svg.setAttribute('aria-hidden', 'true')
      svg.style.display = 'block'
      const frame = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
      frame.setAttribute('x', '2')
      frame.setAttribute('y', '2.5')
      frame.setAttribute('width', '12')
      frame.setAttribute('height', '11')
      frame.setAttribute('rx', '2')
      const split = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      split.setAttribute('d', 'M8 2.5v11M2 8h12')
      svg.appendChild(frame)
      svg.appendChild(split)
      return svg
    }

    function groupButton(sessionId) {
      const button = windowButton(t('group'), groupGlyph(), () => {
        if (groupMenu !== null && !groupMenu.el.hidden && groupMenu.anchor === button) {
          if (groupMenu.pinned) closeGroupMenu()
          else {
            groupMenu.pinned = true
            renderGroupMenu(groupMenu)
          }
          return
        }
        openGroupMenu(button, true, sessionId)
      })
      button.setAttribute(GROUP_BUTTON_ATTR, '')
      button.addEventListener('pointerenter', () => {
        if (groupMenu === null || groupMenu.el.hidden) openGroupMenu(button, false, sessionId)
        else {
          groupMenu.anchor = button
          groupMenu.owner = sessionId
          groupMenu.pinned = false
          cancelGroupClose()
          renderGroupMenu(groupMenu)
          positionGroupMenu(groupMenu)
        }
      })
      button.addEventListener('pointerleave', () => scheduleGroupClose())
      return button
    }

    function teardownGroup() {
      cancelGroupClose()
      if (groupNoticeTimer !== null) window.clearTimeout(groupNoticeTimer)
      groupNoticeTimer = null
      if (group !== null) group.seats.clear()
      if (groupMenu !== null) {
        groupMenu.el.remove()
        groupMenu = null
      }
      if (groupEdges !== null) {
        groupEdges.v.el.remove()
        groupEdges.h.el.remove()
        groupEdges = null
      }
      group = null
    }

    function readWindowRect(sessionId) {
      const rect = windowRects.get(sessionId)
      if (rect === undefined) return null
      return { ...rect }
    }

    function writeWindowRect(sessionId, rect) {
      windowRects.set(sessionId, { ...rect })
      capSessionMap(windowRects, 64)
    }

      function windowTopInset() {
      const root = getComputedStyle(document.documentElement)
      for (const name of ['--dsh-windows-titlebar-height', '--dsh-frame-top-clearance']) {
        const raw = root.getPropertyValue(name).trim()
        const px = Number.parseFloat(raw)
        if (Number.isFinite(px) && px > 0) return Math.round(px)
      }
      return 48
    }

    function clampRect(rect) {
      const top = windowTopInset()
      const usable = Math.max(160, window.innerHeight - top)
      const width = Math.max(320, Math.min(rect.width, window.innerWidth))
      const height = Math.max(240, Math.min(rect.height, usable))
      const maxX = Math.max(0, window.innerWidth - width)
      const maxY = Math.max(top, window.innerHeight - height)
      const x = Math.max(0, Math.min(rect.x, maxX))
      const y = Math.max(top, Math.min(rect.y, maxY))
      return { x: Math.round(x), y: Math.round(y), width: Math.round(width), height: Math.round(height) }
    }

     function reclampWindows() {
      for (const win of windows.values()) {
        if (win.groupHeld === true) continue
        applyWindowRect(win, clampRect(win.rect))
      }
      if (group !== null && group.seats.size > 0) applyGroupLayout()
    }

    function defaultWindowRect() {
      const top = windowTopInset()
         const width = Math.max(320, Math.min(450, window.innerWidth - 80))
      const height = Math.max(320, Math.min(720, window.innerHeight - 80))
      return clampRect({
        x: Math.round((window.innerWidth - width) / 2),
        y: Math.round(top + (window.innerHeight - top - height) / 2),
        width,
        height,
      })
    }

    function applyWindowRect(win, rect) {
      const prev = win.appliedRect
      if (prev === undefined || prev.x !== rect.x) win.el.style.left = rect.x + 'px'
      if (prev === undefined || prev.y !== rect.y) win.el.style.top = rect.y + 'px'
      if (prev === undefined || prev.width !== rect.width) win.el.style.width = rect.width + 'px'
      if (prev === undefined || prev.height !== rect.height) win.el.style.height = rect.height + 'px'
      win.appliedRect = { x: rect.x, y: rect.y, width: rect.width, height: rect.height }
      win.rect = rect
      placeResizer(win)
    }

     function placeResizer(win) {
      const resizer = win.resizer
      if (resizer === void 0 || resizer === null) return
      if (resizer.dataset.dshPinned === '1') return
      resizer.dataset.dshPinned = '1'
      resizer.style.width = '26px'
      resizer.style.height = '26px'
      resizer.style.right = '0'
      resizer.style.bottom = '0'
      resizer.style.left = 'auto'
      resizer.style.top = 'auto'
      resizer.style.zIndex = '50'
    }

     function findFloatScroller(win) {
      const marked = win.body.querySelector('[data-conversation-scroll]')
      if (marked !== null) return marked
      let best = null
      let bestRange = 0
      for (const node of [win.body, ...win.body.querySelectorAll('*')]) {
        if (!(node instanceof HTMLElement)) continue
        const range = node.scrollHeight - node.clientHeight
        if (range <= 8 || node.clientHeight === 0) continue
        const overflow = window.getComputedStyle(node).overflowY
        if (overflow !== 'auto' && overflow !== 'scroll' && overflow !== 'overlay') continue
        if (range > bestRange) {
          bestRange = range
          best = node
        }
      }
      return best
    }

     function syncScrollbar(win) {
      const bar = win.scrollbar
      const thumb = win.scrollThumb
      if (bar === void 0 || thumb === void 0) return
      let host = win.scrollHost
      if (host === void 0 || host === null || !host.isConnected) {
        const found = findFloatScroller(win)
        if (found !== host) {
          if (typeof win.stopScrollWatch === 'function') win.stopScrollWatch()
          win.scrollHost = found
          if (found !== null) {
            const controller = new AbortController()
            found.addEventListener('scroll', () => syncScrollbar(win), { passive: true, signal: controller.signal })
            win.stopScrollWatch = () => controller.abort()
          } else win.stopScrollWatch = null
        }
        host = found
      }
      if (host === null || host === void 0) {
        bar.style.display = 'none'
        win.body.classList.remove('dsh-float-own-scroll')
        return
      }
      const view = host.clientHeight
      const total = host.scrollHeight
      if (total <= view + 8) {
        bar.style.display = 'none'
        win.body.classList.remove('dsh-float-own-scroll')
        return
      }
      bar.style.display = 'block'
      win.body.classList.add('dsh-float-own-scroll')
      const trackHeight = bar.clientHeight
      if (trackHeight === 0) return
      const height = Math.max(96, Math.round(trackHeight * view / total))
      const maxTop = Math.max(0, trackHeight - height)
      const maxScroll = Math.max(1, total - view)
      thumb.style.height = height + 'px'
      thumb.style.transform = 'translateY(' + Math.round(maxTop * (host.scrollTop / maxScroll)) + 'px)'
    }

     function bindScrollbar(win) {
      const bar = win.scrollbar
      const thumb = win.scrollThumb
      if (bar === void 0 || thumb === void 0) return
      thumb.addEventListener('pointerdown', (event) => {
        if (event.button !== 0) return
        const host = win.scrollHost
        if (host === void 0 || host === null) return
        event.preventDefault()
        event.stopPropagation()
        try { thumb.setPointerCapture(event.pointerId) } catch {   }
        const startY = event.clientY
        const startTop = host.scrollTop
        const maxTop = Math.max(1, bar.clientHeight - thumb.offsetHeight)
        const ratio = Math.max(1, host.scrollHeight - host.clientHeight) / maxTop
        win.heldScrollbar = true
        const move = (next) => {
          const maxScroll = Math.max(1, host.scrollHeight - host.clientHeight)
          const target = Math.max(0, Math.min(maxScroll, startTop + (next.clientY - startY) * ratio))
          host.scrollTop = target
             const liveMaxTop = Math.max(1, bar.clientHeight - thumb.offsetHeight)
          thumb.style.transform = 'translateY(' + Math.round(liveMaxTop * (target / maxScroll)) + 'px)'
        }
        const stop = () => {
          win.heldScrollbar = false
          window.removeEventListener('pointermove', move)
          window.removeEventListener('pointerup', stop)
          window.removeEventListener('pointercancel', stop)
          syncScrollbar(win)
        }
        window.addEventListener('pointermove', move)
        window.addEventListener('pointerup', stop)
        window.addEventListener('pointercancel', stop)
      })
    }

     function restackWindows() {
      const stack = [...windows.values()].sort((a, b) => {
        const za = Number.parseFloat(a.el.style.zIndex)
        const zb = Number.parseFloat(b.el.style.zIndex)
        return (Number.isFinite(za) ? za : 0) - (Number.isFinite(zb) ? zb : 0)
      })
      let z = 700
      for (const win of stack) {
        z += 1
        win.el.style.zIndex = String(z)
      }
      windowZ = z
    }

    function raiseWindow(sessionId) {
      const win = windows.get(sessionId)
      if (win === undefined) return
      if (windowZ >= WINDOW_Z_TOP) restackWindows()
      windowZ = Math.min(windowZ + 1, WINDOW_Z_TOP)
      win.el.style.zIndex = String(windowZ)
      refreshSwitchChips()
    }

     function refreshSwitchChips() {
      const live = liveSession()
      const top = topWindow()
      const label = t('switchTo')
      for (const [id, win] of windows) {
        const chip = win.switchChip
        if (chip === undefined) continue
        const show = id === top && id !== live
        if (chip.hidden !== !show) chip.hidden = !show
        if (chip.textContent !== label) chip.textContent = label
        if (chip.title !== label) chip.title = label
      }
    }

     function topWindow() {
      let top = null
      let topZ = -Infinity
      for (const [id, win] of windows) {
        if (win.el.hidden) continue
        const z = Number.parseFloat(win.el.style.zIndex)
        if (!Number.isFinite(z)) continue
        if (z >= topZ) {
          topZ = z
          top = id
        }
      }
      return top
    }

    function windowButton(label, glyph, onClick) {
      const button = document.createElement('button')
      button.type = 'button'
      button.setAttribute('aria-label', label)
      button.title = label
      if (typeof glyph === 'string') button.textContent = glyph
      else if (glyph !== null && glyph !== undefined) button.appendChild(glyph)
        button.style.cssText = 'width:30px;height:30px;flex:none;display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);font:14px/1 system-ui;cursor:pointer'
      button.addEventListener('pointerdown', (event) => {
        event.stopPropagation()
      })
      button.addEventListener('click', (event) => {
        event.stopPropagation()
        onClick()
      })
      return button
    }

     function switchChip(onClick) {
      const button = document.createElement('button')
      button.type = 'button'
      button.setAttribute('data-dsh-conversation-float-switch', '')
      button.textContent = t('switchTo')
      button.title = t('switchTo')
      button.hidden = true
      button.style.cssText = 'flex:none;height:22px;padding:0 8px;border:0;border-radius:6px;background:var(--dsw-alias-interactive-bg-hover, rgba(0,0,0,.08));color:var(--dsw-alias-label-primary, #111);font:11px/1 ui-sans-serif,system-ui;white-space:nowrap;cursor:pointer'
      button.addEventListener('pointerdown', (event) => event.stopPropagation())
      button.addEventListener('click', (event) => {
        event.stopPropagation()
        onClick()
      })
      return button
    }

     function nativeViewTabs() {
      return [...document.querySelectorAll('[role="tab"]')].filter((tab) => (
        tab.closest('[data-dockkit-tab]') === null &&
        tab.closest(`[${WINDOW_ATTR}]`) === null
      ))
    }

    function ensureWindow(sessionId) {
      const existing = windows.get(sessionId)
      if (existing !== undefined) return existing
      const root = document.getElementById('root')
      if (root === null) return null
      const el = document.createElement('div')
      el.setAttribute(WINDOW_ATTR, sessionId)
      el.setAttribute('role', 'dialog')
        const titleId = 'dsh-float-title-' + sessionId
      el.setAttribute('aria-labelledby', titleId)
      el.tabIndex = -1
      const header = document.createElement('div')
      header.setAttribute(WINDOW_GRIP_ATTR, '')
      header.tabIndex = -1
      const title = document.createElement('span')
      title.setAttribute(WINDOW_TITLE_ATTR, '')
      title.id = titleId
      title.style.cssText = 'flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:600 12px/1.2 ui-sans-serif,system-ui'
      title.textContent = sessionTitle(sessionId) ?? t('floatTitle')
      const body = document.createElement('div')
      body.setAttribute(WINDOW_BODY_ATTR, '')
      const resizer = document.createElement('div')
      resizer.setAttribute(WINDOW_RESIZE_ATTR, '')
      header.appendChild(title)
        const chip = switchChip(() => switchToWindow(sessionId))
      header.appendChild(chip)
      header.appendChild(windowButton(t('minimize'), '—', () => minimiseWindow(sessionId)))
      header.appendChild(groupButton(sessionId))
      header.appendChild(windowButton(t('close'), '✕', () => closeWindow(sessionId)))
      const scrollbar = document.createElement('div')
      scrollbar.setAttribute(WINDOW_SCROLLBAR_ATTR, '')
      const scrollThumb = document.createElement('div')
      scrollThumb.setAttribute(WINDOW_SCROLLBAR_THUMB_ATTR, '')
      scrollbar.appendChild(scrollThumb)
      el.appendChild(header)
      el.appendChild(body)
      el.appendChild(scrollbar)
      el.appendChild(resizer)
      el.hidden = true
      root.appendChild(el)
      const win = {
        el, body, title, header, resizer, scrollbar, scrollThumb, switchChip: chip,
        rect: readWindowRect(sessionId) ?? defaultWindowRect(),
        groupHeld: false,
      }
      windows.set(sessionId, win)
      applyWindowRect(win, clampRect(win.rect))
      placeResizer(win)
      bindScrollbar(win)
      bindWindowDrag(sessionId, win)
        win.stopBandDrag = trackPanelDrag(el, sessionId)
      refreshSwitchChips()
         queueMicrotask(syncTaskbar)
      return win
    }

    function bindWindowDrag(sessionId, win) {
      let grab = null
      win.el.addEventListener('pointerdown', () => raiseWindow(sessionId), true)
      win.header.addEventListener('pointerdown', (event) => {
        if (event.button !== 0) return
        closeGroupMenu()
        grab = { x: event.clientX, y: event.clientY, rect: win.rect, moved: false }
        try { win.header.setPointerCapture(event.pointerId) } catch {   }
        event.preventDefault()
      })
      win.header.addEventListener('pointermove', (event) => {
        if (grab === null) return
        const dx = event.clientX - grab.x
        const dy = event.clientY - grab.y
        if (!grab.moved && (Math.abs(dx) > 2 || Math.abs(dy) > 2)) {
          grab.moved = true
          releaseGroupSeat(sessionId)
        }
        applyWindowRect(win, clampRect({
          x: grab.rect.x + dx,
          y: grab.rect.y + dy,
          width: grab.rect.width,
          height: grab.rect.height,
        }))
      })
      const drop = () => {
        if (grab === null) return
        grab = null
        writeWindowRect(sessionId, win.rect)
      }
      win.header.addEventListener('pointerup', drop)
      win.header.addEventListener('pointercancel', drop)

      let sizing = null
      win.resizer.addEventListener('pointerdown', (event) => {
        if (event.button !== 0) return
        closeGroupMenu()
        sizing = { x: event.clientX, y: event.clientY, rect: win.rect, moved: false }
        try { win.resizer.setPointerCapture(event.pointerId) } catch {   }
        event.preventDefault()
        event.stopPropagation()
      })
      win.resizer.addEventListener('pointermove', (event) => {
        if (sizing === null) return
        const dx = event.clientX - sizing.x
        const dy = event.clientY - sizing.y
        if (!sizing.moved && (Math.abs(dx) > 2 || Math.abs(dy) > 2)) {
          sizing.moved = true
          releaseGroupSeat(sessionId)
        }
        applyWindowRect(win, clampRect({
          x: sizing.rect.x,
          y: sizing.rect.y,
          width: sizing.rect.width + dx,
          height: sizing.rect.height + dy,
        }))
      })
      const settled = () => {
        if (sizing === null) return
        sizing = null
        writeWindowRect(sessionId, win.rect)
      }
      win.resizer.addEventListener('pointerup', settled)
      win.resizer.addEventListener('pointercancel', settled)
    }

     function currentPanel() {
      try {
        return layout?.panelInfo?.getSnapshot?.()?.activePanelId ?? null
      } catch {
        return null
      }
    }

     function switchToWindow(sessionId, keepPage = true) {
      const page = keepPage && mainPanelOpen() ? currentPanel() : null
      let switched = false
      let threw = false
      try {
        const workspace = typeof ctxRef?.get === 'function' ? ctxRef.get('uiWorkspace') : null
        if (workspace !== null && workspace !== undefined && typeof workspace.openSession === 'function') {
          workspace.openSession(sessionId)
          switched = true
        }
      } catch (error) {
        threw = true
        report('[conversation-float] could not switch the conversation:', error)
      }
      if (page !== null) {
          try {
          layout?.selectPanel?.(page)
        } catch (error) {
          report('[conversation-float] could not put the page back:', error)
        }
      }
      if (!switched) {
          if (!threw) report('[conversation-float] no uiWorkspace service to switch the Session')
        return
      }
      raiseWindow(sessionId)
           notifyLayout()
      refreshSwitchChips()
           if (page !== null) return
      let lastSeen = '__start__'
      untilFrame(() => {
        const column = findColumn()
        const shown = column === null ? null : columnSession(column)
        if (shown !== lastSeen) {
          lastSeen = shown
          notifyLayout()
          refreshSwitchChips()
        }
        return shown === sessionId
      }, null, 2500)
    }

    function showWindow(sessionId) {
      const win = ensureWindow(sessionId)
      if (win === null) return null
      win.el.hidden = false
      raiseWindow(sessionId)
         try {
        const active = document.activeElement
        if (active === null || !win.el.contains(active)) win.el.focus({ preventScroll: true })
      } catch {   }
       bumpContentEpoch(sessionId)
        requestAnimationFrame(() => {
        syncScrollbar(win)
        scheduleRescueSync()
      })
      return win
    }

     function minimiseWindow(sessionId) {
          let another = false
      for (const [id, win] of windows) {
        if (id === sessionId || win.el.hidden) continue
        another = true
        break
      }
      const wasAlone = chromeless && !another
      hideWindow(sessionId)
      if (!wasAlone) {
        notifyState()
        return
      }
      setChromeless(false)
          applyChromeTarget({ leftCollapsed: true, rightExpanded: false })
      notifyState()
    }

    function hideWindow(sessionId) {
      const win = windows.get(sessionId)
      if (win === undefined) return
      releaseGroupSeat(sessionId)
      win.el.hidden = true
         if (liveSession() === sessionId) {
        untilFrame(() => {
          const column = findColumn()
          return column !== null && column.isConnected && column.closest(`[${WINDOW_ATTR}]`) === null
        }, healComposerSoon, 1200)
      }
      refreshSwitchChips()
    }

    function destroyWindow(sessionId) {
      const win = windows.get(sessionId)
      if (win === undefined) return
      if (groupMenu !== null && !groupMenu.el.hidden && groupMenu.anchor !== null) {
        const holder = groupMenu.anchor.closest('[' + WINDOW_ATTR + ']')
        if (holder !== null && holder.getAttribute(WINDOW_ATTR) === sessionId) closeGroupMenu()
      }
      releaseGroupSeat(sessionId)
      windows.delete(sessionId)
        if (movedColumn !== null && win.el.contains(movedColumn)) detachColumn()
      if (typeof win.stopBandDrag === 'function') {
        try { win.stopBandDrag() } catch {   }
        win.stopBandDrag = null
      }
      if (typeof win.stopScrollWatch === 'function') {
        try { win.stopScrollWatch() } catch {   }
        win.stopScrollWatch = null
      }
      win.el.remove()
      queueMicrotask(syncTaskbar)
      refreshSwitchChips()
      scheduleRescueSync()
    }

     function tabIdFor(sessionId) {
      if (sessionId === null) return null
      try {
        const tabs = sidebarRight?.tabsIn?.(sessionId) ?? []
        const mine = tabs.find((tab) => tab && tab.kind === CHAT_KIND)
        return typeof mine?.id === 'string' ? mine.id : null
      } catch (error) {
        report('[conversation-float] could not read this Session tab list:', error)
        return null
      }
    }

     function closeWindow(sessionId) {
      const id = tabIdFor(sessionId)
      if (id !== null) {
        try {
          if (typeof sidebarRight?.closeIn === 'function') sidebarRight.closeIn(sessionId, id)
          else sidebarRight?.hide?.(id)
        } catch (error) {
          report('[conversation-float] could not close the tab:', error)
        }
      }
        untilFrame(
        () => !windows.has(sessionId),
        () => { if (liveSession() === sessionId) healComposerSoon() },
        600,
        () => {
          if (windows.has(sessionId)) destroyWindow(sessionId)
          if (liveSession() === sessionId) healComposerSoon()
        },
      )
    }

     const taskRows = new Map()

     function syncTaskbar() {
      if (ctxRef === null) return
      for (const [sessionId] of windows) {
        if (taskRows.has(sessionId)) continue
        const rowId = 'conversation-window:' + sessionId
        const label = sessionTitle(sessionId) ?? t('floatTitle')
        try {
          const disposePanel = ctxRef.slots.register({ name: 'main', key: rowId, locale: NS }, makeWindowPanel(sessionId))
          const disposeRow = ctxRef.slots.register(
            { name: 'sidebar.panellist', id: rowId, order: 20, label: () => label },
            makeDockIcon(sessionId),
          )
          taskRows.set(sessionId, [disposePanel, disposeRow])
        } catch (error) {
          report('[conversation-float] could not register the taskbar row:', error)
        }
      }
      for (const [sessionId, disposers] of [...taskRows]) {
        if (windows.has(sessionId)) continue
        taskRows.delete(sessionId)
        for (const off of disposers) {
          try { off() } catch {   }
        }
      }
    }

     const SIDEBAR_SURFACE_KEY = 'dsh.sidebar-right.v1.'

     const rescueRows = new Map()
     const restoredCleared = new Set()
     let rescueSyncQueued = false
     let rescueSyncOff = false

    function scheduleRescueSync() {
      if (rescueSyncQueued || rescueSyncOff) return
      rescueSyncQueued = true
      window.requestAnimationFrame(() => {
        rescueSyncQueued = false
        if (rescueSyncOff) return
        try { syncRescueRows() } catch (error) { report('[conversation-float] rescue rows failed:', error) }
      })
    }

     function storedSidebarLayout(sessionId) {
      try {
        const raw = window.localStorage.getItem(SIDEBAR_SURFACE_KEY + sessionId)
        if (raw === null) return null
        const saved = JSON.parse(raw)?.bySession?.[sessionId]
        if (saved === null || saved === undefined) return null
        return typeof saved.layout === 'object' && saved.layout !== null ? saved.layout : null
      } catch (error) {
        return null
      }
    }

     function storedDockHoldsOurs(layout) {
      if (layout === null || typeof layout !== 'object') return false
      const tabs = layout.tabs
      if (tabs === null || tabs === undefined || typeof tabs !== 'object') return false
      let ours = null
      for (const tabId of Object.keys(tabs)) {
        if (tabs[tabId]?.kind === CHAT_KIND) { ours = tabId; break }
      }
      if (ours === null) return false
      const nodes = layout.nodes
      if (nodes === null || nodes === undefined || typeof nodes !== 'object') return false
      for (const nodeId of Object.keys(nodes)) {
        const node = nodes[nodeId]
        if (node === null || node === undefined || node.kind !== 'pane') continue
        if (node.host !== 'dock') continue
        if (!Array.isArray(node.tabs)) continue
        if (node.tabs.includes(ours)) return true
      }
      return false
    }

     function storedRaisedDocks() {
      const out = []
      try {
        const store = window.localStorage
        for (let index = 0; index < store.length; index += 1) {
          const key = store.key(index)
          if (key === null || !key.startsWith(SIDEBAR_SURFACE_KEY)) continue
          const sessionId = key.slice(SIDEBAR_SURFACE_KEY.length)
          if (sessionId === '' || windows.has(sessionId)) continue
          if (!invokedThisRun.has(sessionId)) continue
          const layout = storedSidebarLayout(sessionId)
          if (layout === null || layout.expanded === true) continue
          if (!storedDockHoldsOurs(layout)) continue
          out.push(sessionId)
        }
      } catch (error) {
        report('[conversation-float] could not read the stored right sidebar:', error)
      }
      return out
    }

     function clearRestoredDock(sessionId) {
      if (sessionId === null || invokedThisRun.has(sessionId)) return
      if (restoredCleared.has(sessionId)) return
      if (tabIdFor(sessionId) === null) return
      restoredCleared.add(sessionId)
      queueMicrotask(() => {
        try {
          closeTabFor(sessionId)
        } catch (error) {
          report('[conversation-float] could not clear a restored tab:', error)
        }
      })
    }

     function syncRescueRows() {
      if (ctxRef === null) return
      clearRestoredDock(liveSession())
      const wanted = new Map()
      for (const sessionId of storedRaisedDocks()) {
        wanted.set(sessionId, sessionTitle(sessionId) ?? t('floatTitle'))
      }
      for (const [sessionId, entry] of [...rescueRows]) {
        if (wanted.get(sessionId) === entry.label) continue
        rescueRows.delete(sessionId)
        try { entry.dispose() } catch {   }
      }
      for (const [sessionId, label] of wanted) {
        if (rescueRows.has(sessionId)) continue
        try {
          const dispose = ctxRef.slots.register(
            { name: 'sidebar.panellist', id: RESCUE_ID + sessionId, order: 21, label: () => label },
            makeRescueIcon(sessionId),
          )
          rescueRows.set(sessionId, { label, dispose })
        } catch (error) {
          report('[conversation-float] could not register the rescue row:', error)
        }
      }
    }

     function expandBarFor(sessionId) {
      const layout = storedSidebarLayout(sessionId)
      if (layout !== null && layout.expanded === true) return
        const expand = document.querySelector('[data-sidebar-right-expand]')
      if (expand instanceof HTMLElement) {
        try { expand.click(); return } catch {   }
      }
        const panel = document.querySelector(`[data-sidebar-right-session="${sessionId}"][data-sidebar-right-panel]`)
      if (panel === null || panel.getAttribute('data-sidebar-right-open') !== null) return
      try {
        sidebarRight?.toggleExpanded?.()
      } catch (error) {
        report('[conversation-float] could not expand the right sidebar:', error)
      }
    }

     function rescueDocked(sessionId) {
         switchToWindow(sessionId, false)
      untilFrame(
        () => {
          const column = findColumn()
          return column !== null && columnSession(column) === sessionId
        },
        () => {
          expandBarFor(sessionId)
          scheduleRescueSync()
        },
        2000,
        () => {
          expandBarFor(sessionId)
          scheduleRescueSync()
        },
      )
    }

     function taskbarRowPress(event) {
        scheduleRescueSync()
      const target = event.target
      if (!(target instanceof Element)) return
      const row = target.closest(`button[${ROW_MARK_ATTR}], button[${RESCUE_ATTR}]`)
      if (row === null) return
      const rescueId = row.getAttribute(RESCUE_ATTR)
      if (rescueId !== null && rescueId !== '') {
        event.preventDefault()
        event.stopPropagation()
        rescueDocked(rescueId)
        return
      }
      const sessionId = row.getAttribute(ROW_MARK_ATTR)
      if (sessionId === null || sessionId === '') return
      event.preventDefault()
      event.stopPropagation()
      showWindow(sessionId)
    }

     function makeWindowPanel(sessionId) {
      return function WindowPanel() {
        React.useEffect(() => {
          showWindow(sessionId)
          try {
            layout?.selectPanel?.(null)
          } catch (error) {
            report('[conversation-float] could not restore the conversation panel:', error)
          }
        }, [])
        return null
      }
    }

    function Icon({ name, size = 16 }) {
      const paths = ICONS[name] ?? ICONS.dot
      return h(
        'svg',
        {
          viewBox: '0 0 24 24', width: size, height: size, fill: 'none',
          stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round',
          strokeLinejoin: 'round', 'aria-hidden': true, style: { display: 'block' },
        },
        paths.map((d, index) => h('path', { key: index, d })),
      )
    }

    const ICONS = {
      window: ['M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5z', 'M4 8.5h16'],
      dot: ['M12 12h.01'],
    }

    const CSS = `
.dsw-icon {
  display: inline-flex; align-items: center; justify-content: center;

  width: 28px; height: 28px; padding: 0; border: 0; border-radius: 8px;
  background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer;
  transition: background .12s ease, color .12s ease;
}

.dsw-icon:hover { background: var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-layer-2)); color: var(--dsw-alias-label-primary); }

.dsw-menu-row {
  display: flex; align-items: center; width: 100%; min-height: 32px;
  padding: 6px 10px; border: 0; border-radius: 6px; background: transparent;
  font: inherit; text-align: left; color: var(--dsw-alias-label-primary); cursor: pointer;
}
.dsw-menu-row:hover { background: var(--dsw-alias-bg-layer-2); }
.dsw-menu-row:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
.dsw-icon:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }

[data-dsh-conversation-float-rescue][data-dsh-conversation-float-rescue-icon="panel"] svg {
  transform: scaleX(-1);
}
.dsw-host {
  position: relative;
  display: flex; flex-direction: column;
  width: 100%; height: 100%; min-height: 0; overflow: hidden;
  background: var(--dsw-alias-bg-base);
}

.dsw-preview {

  position: fixed; left: 0; top: 0; z-index: 940; pointer-events: none;
  will-change: transform, width, height;
  border: 2px dashed var(--dsw-alias-brand-primary, #4d6bfe);
  border-radius: 12px;
  box-sizing: border-box;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4d6bfe) 12%, transparent);
  display: flex; align-items: center; justify-content: center;
  transition: transform .09s ease, width .09s ease, height .09s ease;
}

[data-dsh-conversation-float-float] [data-dockkit-float-grip] {
  touch-action: none;
  -webkit-user-select: none; user-select: none;
  -webkit-touch-callout: none;
}

[data-dsh-conversation-float-window] {
  position: fixed; z-index: 700;
  display: flex; flex-direction: column;
  min-width: 320px; min-height: 240px;
  background: var(--dsw-alias-bg-base, #fff);
  border: 1px solid var(--dsw-alias-border-l3, rgba(0, 0, 0, .14));
  border-radius: 12px;
  box-shadow: 0 18px 48px rgba(15, 23, 42, .28);
  overflow: hidden;
}
[data-dsh-conversation-float-window][hidden] { display: none; }

[data-dsh-conversation-float-armed] [data-dsh-conversation-float-window-grip] {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4d6bfe) 16%, var(--dsw-alias-bg-layer-2, #f5f6f8));
}
[data-dsh-conversation-float-switch][hidden] { display: none; }
[data-dsh-conversation-float-window-grip] {
  flex: none; display: flex; align-items: center; gap: 4px;
  height: 34px; padding: 0 6px 0 12px;
  background: var(--dsw-alias-bg-layer-2, #f5f6f8);
  border-bottom: 1px solid var(--dsw-alias-border-l4, rgba(0, 0, 0, .08));
  cursor: grab; user-select: none; touch-action: none;
  color: var(--dsw-alias-label-primary, #111);
}
[data-dsh-conversation-float-window-grip]:active { cursor: grabbing; }
[data-dsh-conversation-float-window-body] {
  flex: 1 1 auto; min-height: 0; min-width: 0; display: flex; flex-direction: column;
  background: var(--dsw-alias-bg-base, #fff); overflow: hidden;
}
[data-dsh-conversation-float-window-body] > * { flex: 1 1 auto; min-height: 0; min-width: 0; }

[data-dsh-conversation-float-factory] [data-composer-seat] { display: none !important; }
[data-dsh-conversation-float-factory-live] [data-composer-seat] { display: flex !important; }
[data-dsh-conversation-float-factory-live] [data-dsh-conversation-float-anchor] { display: none !important; }

[data-dsh-conversation-float-window-body].dsh-float-own-scroll * { scrollbar-width: none; }
[data-dsh-conversation-float-window-body].dsh-float-own-scroll *::-webkit-scrollbar { width: 0; height: 0; }
[data-dsh-conversation-float-window-scrollbar] {
  position: absolute; top: 34px; right: 0; bottom: 30px; width: 16px;
  z-index: 40; display: none; touch-action: none; pointer-events: none;
}
[data-dsh-conversation-float-window-scrollbar-thumb] {
  position: absolute; top: 0; left: 0; right: 0; min-height: 96px;
  border-radius: 999px; will-change: transform;
  pointer-events: auto;
  background: color-mix(in srgb, var(--dsw-alias-label-secondary, #6b7280) 55%, transparent);
}
[data-dsh-conversation-float-window-resize] {
  position: absolute; right: 0; bottom: 0; width: 26px; height: 26px; z-index: 50;
  cursor: nwse-resize; touch-action: none; pointer-events: auto;
  background: linear-gradient(135deg, transparent 50%, var(--dsw-alias-border-l3, rgba(0, 0, 0, .22)) 50%);
}
[data-dsh-conversation-float-hide-pane] {
  visibility: hidden !important;
  pointer-events: none !important;
}
[data-dsh-conversation-float-transit] {
  visibility: hidden !important;
}

[data-dsh-conversation-float-chromeless] {
  display: none !important;
}
.dsw-preview-label {
  font-size: 15px; font-weight: 600; letter-spacing: .04em;
  color: var(--dsw-alias-brand-primary, #4d6bfe);
  background: var(--dsw-alias-bg-base, #fff);
  border-radius: 999px; padding: 4px 14px;
}

[data-dsh-conversation-float-group-held] {
  box-sizing: border-box;
  box-shadow: 0 0 0 1px var(--dsw-alias-brand-primary, #4d6bfe), 0 18px 48px rgba(15, 23, 42, .28);
}

.dsw-group-menu {
  position: fixed; z-index: 970; width: 258px; box-sizing: border-box;
  padding: 11px; border-radius: 12px;
  background: var(--dsw-alias-bg-base, #fff);
  border: 1px solid var(--dsw-alias-border-l3, rgba(0, 0, 0, .14));
  box-shadow: 0 16px 38px rgba(15, 23, 42, .24);
  color: var(--dsw-alias-label-primary, #111);
  font: 12px/1.35 ui-sans-serif, system-ui;
}
.dsw-group-menu[hidden] { display: none; }
.dsw-group-title { font-weight: 600; font-size: 12px; }
.dsw-group-hint {
  margin: 3px 0 8px; font-size: 11px;
  color: var(--dsw-alias-label-secondary, #6b7280);
}
.dsw-group-section { margin-top: 8px; }
.dsw-group-section-title {
  margin-bottom: 5px; font-size: 11px;
  color: var(--dsw-alias-label-secondary, #6b7280);
}
.dsw-group-diagram { display: grid; gap: 4px; grid-template-columns: 1fr 1fr; }
.dsw-group-diagram[data-mode="quad"] { grid-template-rows: 38px 38px; }
.dsw-group-cell {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 1px; min-width: 0; min-height: 38px; padding: 3px 5px; box-sizing: border-box; overflow: hidden;
  border: 1px dashed var(--dsw-alias-border-l3, rgba(0, 0, 0, .3));
  border-radius: 7px; background: transparent; color: inherit;
  font: 11px/1.2 ui-sans-serif, system-ui; cursor: pointer;
}
.dsw-group-cell:hover:not(:disabled) {
  border-color: var(--dsw-alias-brand-primary, #4d6bfe);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4d6bfe) 8%, transparent);
}
.dsw-group-cell.is-owned, .dsw-group-cell.is-self {
  border-style: solid;
  border-color: var(--dsw-alias-brand-primary, #4d6bfe);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4d6bfe) 12%, transparent);
}
.dsw-group-cell.is-blocked, .dsw-group-cell:disabled { opacity: .4; cursor: not-allowed; }
.dsw-group-cell-label { font-weight: 600; }
.dsw-group-cell-note {
  display: block; width: 100%; max-width: 100%;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  font-size: 10px; color: var(--dsw-alias-label-secondary, #6b7280);
}
.dsw-group-release {
  width: 100%; margin-top: 9px; padding: 6px 8px;
  border: 0; border-radius: 7px;
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, .06));
  color: var(--dsw-alias-label-primary, #111);
  font: 11px/1 ui-sans-serif, system-ui; cursor: pointer;
}
.dsw-group-release:hover { background: var(--dsw-alias-brand-primary, #4d6bfe); color: #fff; }

[data-dsh-conversation-float-group-edge] {
  position: fixed; z-index: 950;
  touch-action: none; background: transparent;
}
[data-dsh-conversation-float-group-edge]::after {
  content: ''; position: absolute; border-radius: 2px;
  background: var(--dsw-alias-brand-primary, #4d6bfe);
  opacity: .38; transition: opacity .12s ease;
}
[data-dsh-conversation-float-group-edge]:hover::after { opacity: .95; }
[data-dsh-conversation-float-group-edge][data-dragging]::after { opacity: .95; }
[data-dsh-conversation-float-group-edge][data-edge="v"]::after { left: 3px; top: 0; bottom: 0; width: 2px; }
[data-dsh-conversation-float-group-edge][data-edge="h"]::after { top: 3px; left: 0; right: 0; height: 2px; }
`

    function Styles() {
      return h('style', { 'data-plugin-css': NS }, CSS)
    }

     function onEntryClick() {
      const sessionId = liveSession()
      if (sessionId === null) return
      const win = windows.get(sessionId)
      if (win === undefined) {
        openFloating()
        return
      }
        if (win.el.hidden) {
        showWindow(sessionId)
        notifyState()
        return
      }
         setChromeless(!chromeless)
      notifyState()
    }

     function escapeOnKey(event) {
      if (event.key !== 'Escape') return
      if (groupMenu !== null && !groupMenu.el.hidden) {
        closeGroupMenu()
        return
      }
      if (!chromeless) return
      revealChrome()
    }

     function HeaderAction() {
      const [, bump] = React.useState(0)
      React.useEffect(() => {
        const fn = () => bump((n) => n + 1)
        stateListeners.add(fn)
        return () => stateListeners.delete(fn)
      }, [])
      return h(
        'button',
        {
          type: 'button',
          className: 'dsw-icon',
          title: entryTitle(),
          'aria-label': entryTitle(),
          [ANCHOR_ATTR]: '',
          onClick: onEntryClick,
        },
        h(Styles),
        h(Icon, { name: 'window' }),
      )
    }

     function makeDockIcon(sessionId) {
      return function DockIcon({ size = 16 }) {
        const ref = React.useRef(null)
        React.useLayoutEffect(() => {
          const icon = ref.current
          const row = icon === null ? null : icon.closest('button')
          if (row !== null) row.setAttribute(ROW_MARK_ATTR, sessionId)
        })
        return h('span', { ref, style: { display: 'contents' } }, h(Icon, { name: 'window', size }))
      }
    }

     function makeRescueIcon(sessionId) {
      return function RescueIcon({ size = 16 }) {
        const ref = React.useRef(null)
        React.useLayoutEffect(() => {
          const icon = ref.current
          const row = icon === null ? null : icon.closest('button')
          if (row !== null) {
            row.setAttribute(RESCUE_ATTR, sessionId)
              row.setAttribute('data-dsh-conversation-float-rescue-icon', PanelLeftIcon === null ? 'window' : 'panel')
          }
        })
        const glyph = PanelLeftIcon === null ? h(Icon, { name: 'window', size }) : h(PanelLeftIcon, { size })
        return h('span', { ref, style: { display: 'contents' } }, glyph)
      }
    }

     function SessionPanel(props) {
      const host = React.useRef(null)
      const sessionRef = React.useRef(null)
       const hostEl = React.useRef(null)
       const paneRef = React.useRef(null)
      const [portalTarget, setPortalTarget] = React.useState(null)
      const [epoch, setEpoch] = React.useState(0)
       const [mode, setMode] = React.useState(null)
       const [floating, setFloating] = React.useState(false)
      const content = React.useMemo(() => {
        if (typeof props.renderFactorySlot !== 'function') return null
        try {
               return props.renderFactorySlot('conversation.content', { variant: 'embedded', phase: 'active', hero: false })
        } catch (error) {
          report('[conversation-float] could not render the conversation content:', error)
          return null
        }
      }, [props.renderFactorySlot])
      React.useLayoutEffect(() => {
        const container = host.current
        if (container === null) return undefined
        const sessionId = container.closest('[data-sidebar-right-session]')?.getAttribute('data-sidebar-right-session') ?? null
        sessionRef.current = sessionId
        let disposed = false
        let seenPane = null
         let closing = false
        const onEpoch = (id) => {
          if (id === sessionRef.current) setEpoch((value) => value + 1)
        }
        epochListeners.add(onEpoch)
         const decide = () => {
          if (disposed) return
          const el = host.current
          if (el === null) return
              if (!closing && sessionId !== null && !invokedThisRun.has(sessionId) && tabIdFor(sessionId) !== null) {
            closing = true
              queueMicrotask(() => {
              try {
                closeTabFor(sessionId)
              } catch (error) {
                report('[conversation-float] could not clear a restored tab:', error)
              }
            })
            return
          }
          const pane = el.closest('[' + FLOAT_ATTR + ']')
          const paneChanged = pane !== seenPane
          seenPane = pane
          paneRef.current = pane
          let win = sessionId === null ? undefined : windows.get(sessionId)
          if (pane !== null && sessionId !== null) {
            let created = false
            if (win === undefined) {
              try {
                win = ensureWindow(sessionId)
                created = win !== undefined
              } catch (error) {
                report('[conversation-float] could not lift the conversation into its window:', error)
                win = undefined
              }
            }
            if (win !== undefined) {
              pane.setAttribute(WINDOW_HIDE_PANE_ATTR, '')
              if (created || paneChanged) showWindow(sessionId)
            }
            setFloating(win !== undefined)
            setPortalTarget(win === undefined ? null : win.body)
          } else {
            if (win !== undefined) {
                 destroyWindow(sessionId)
              win = undefined
            }
            setFloating(false)
            setPortalTarget(null)
          }
             if (movedColumn !== null && sessionId !== null && win !== undefined && win.body.contains(movedColumn)) {
            const held = columnSession(movedColumn)
            if (held !== null && held !== sessionId) {
                 const tabsBefore = nativeViewTabs()
              const onFirstPage = tabsBefore[0] === undefined || tabsBefore[0].getAttribute('aria-selected') === 'true'
              handOffColumn(selectedSession() ?? liveSession())
              if (!onFirstPage) {
                  window.requestAnimationFrame(() => {
                  const first = nativeViewTabs()[0]
                  if (first === undefined) return
                  if (first.getAttribute('aria-selected') === 'true') return
                  try { first.click() } catch {   }
                })
              }
            }
          }
              const live = liveSession()
          if (live === null) return
          const mine = live === sessionId
          const target = pane !== null && win !== undefined ? win.body : el
          hostEl.current = target
                  const columnNow = findColumn()
          const page = mainPanelOpen() && (columnNow === null || columnSession(columnNow) === null)
          if (page && movedColumn !== null && win !== undefined && win.body.contains(movedColumn)) {
            try {
              detachColumn()
            } catch (error) {
              report('[conversation-float] could not hand the page its column:', error)
            }
          }
                      if (page && mine && chromeless) revealChrome()
          const next = (mine && !page)
            ? (pane !== null ? 'column' : (findColumn() !== null ? 'column' : 'factory'))
            : (mine && page ? 'factory-live' : 'factory')
          setMode((prev) => (prev === next ? prev : next))
            if (next === 'column' && (movedColumn === null || !target.contains(movedColumn))) {
               const holder = movedColumn === null ? null : movedColumn.closest(`[${WINDOW_ATTR}]`)
            const holderId = holder === null ? null : holder.getAttribute(WINDOW_ATTR)
            if (holderId === null || holderId === sessionId) {
              try { attachColumn(target) } catch (error) {
                report('[conversation-float] could not host the live column:', error)
              }
            }
          }
        }
        layoutListeners.add(decide)
        decide()
          return () => {
          try {
            disposed = true
            epochListeners.delete(onEpoch)
            layoutListeners.delete(decide)
            const pane = paneRef.current
            paneRef.current = null
            if (pane !== null) pane.removeAttribute(WINDOW_HIDE_PANE_ATTR)
            setPortalTarget(null)
            const gone = sessionRef.current
            sessionRef.current = null
            if (gone !== null) destroyWindow(gone)
          } catch (error) {
            report('[conversation-float] window cleanup failed:', error)
          }
        }
      }, [])
        React.useLayoutEffect(() => {
        if (mode !== 'column') return undefined
        const target = hostEl.current
        if (target === null) return undefined
        if (movedColumn === null || !target.contains(movedColumn)) attachColumn(target)
           healComposerSoon()
        return () => {
            if (movedColumn !== null && target.contains(movedColumn)) detachColumn()
        }
      }, [mode, portalTarget, floating])
      const hostProps = { className: 'dsw-host', ref: host, [BODY_ATTR]: '' }
      let body = null
        if (mode === 'factory' || mode === 'factory-live') {
            const live = mode === 'factory-live'
        let header = null
        if (live && typeof props.renderSlot === 'function') {
          try {
            header = props.renderSlot('conversation.session.header', { hideChrome: false })
          } catch (error) {
            report('[conversation-float] could not render the live header:', error)
          }
        }
        const shell = h('div', {
          key: epoch,
          [FACTORY_ATTR]: '',
          [FACTORY_LIVE_ATTR]: live ? '' : undefined,
          style: { display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0, minWidth: 0, height: '100%' },
        }, header, content)
        body = floating && portalTarget !== null ? ReactDOM.createPortal(shell, portalTarget) : shell
      }
      return h('div', hostProps, h(Styles), body)
    }

     function MoveRow({ onDismiss, label, onSelect }) {
      const select = () => {
        try {
          onDismiss?.()
        } catch {
         }
        onSelect()
      }
        if (MenuItemButton !== null) return h(MenuItemButton, { icon: h(Icon, { name: 'window' }), onSelect: select }, label)
      return h('button', { type: 'button', role: 'menuitem', className: 'dsw-menu-row', onClick: select }, label)
    }

     function MoveLeftRow({ onDismiss }) {
      if (conversationInLeftbar()) return null
      return h(MoveRow, { onDismiss, label: t('moveLeft'), onSelect: moveConversationLeft })
    }

     function MoveRightRow({ onDismiss }) {
      if (conversationInRightbar()) return null
      return h(MoveRow, { onDismiss, label: t('moveRight'), onSelect: moveConversationRight })
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctxRef = ctx
          try { window.__dshFloatBuild = 'nosnapshot-0.3.5' } catch {   }
        ctx.effect(() => {
          try {
            return ctx.locale.register(NS, Object.fromEntries(LOCALES.map((id) => [id, { title: COPY[id].floatTitle, description: COPY[id].description }])))
          } catch {
            return () => {}
          }
        })

          ctx.effect(() =>
          ctx.locale.subscribe(() => {
            notifyState()
            if (preview !== null && preview.zone !== null) preview.label.textContent = previewLabel(preview.zone, preview.own)
          }),
        )

        const register = (slot, id, component, options = {}) =>
          ctx.effect(() =>
            ctx.slots.inject(slot, () =>
              ctx.slots.register({ name: slot, id, locale: NS, ...options }, component),
            ),
          )

        register('conversation.session.header.utilities', 'conversation-float-control', HeaderAction, { order: 30 })
          register('sidebar.panellist.actions', 'conversation-float-stow', MoveLeftRow, { order: 100 })
        register('sidebar.right.tab.guide.actions', 'conversation-float-move', MoveRightRow, { order: 100 })

        ctx.effect(() => {
          window.addEventListener('keydown', escapeOnKey, true)
          document.addEventListener('click', taskbarRowPress, true)
            const onGroupOutside = (event) => {
            if (groupMenu === null || groupMenu.el.hidden) return
            const target = event.target
            if (!(target instanceof Element)) return
            if (target.closest('[' + GROUP_MENU_ATTR + ']') !== null) return
            if (target.closest('[' + GROUP_BUTTON_ATTR + ']') !== null) return
            closeGroupMenu()
          }
          document.addEventListener('pointerdown', onGroupOutside, true)
            const onHand = (event) => {
            const target = event.target
            if (!(target instanceof Element)) return
            if (target.closest(`[${FLOAT_ATTR}], [${WINDOW_ATTR}]`) !== null) return
            if (typeof chromeApplyStop === 'function') chromeApplyStop()
          }
          window.addEventListener('pointerdown', onHand, true)
            const onBarKey = (event) => {
            if (event.code !== 'Backslash' && event.key !== '\\') return
            if (!event.ctrlKey && !event.metaKey) return
            scheduleRescueSync()
          }
          window.addEventListener('keydown', onBarKey, true)
          return () => {
            window.removeEventListener('keydown', escapeOnKey, true)
            window.removeEventListener('keydown', onBarKey, true)
            document.removeEventListener('click', taskbarRowPress, true)
            document.removeEventListener('pointerdown', onGroupOutside, true)
            window.removeEventListener('pointerdown', onHand, true)
          }
        })

           for (const dock of document.querySelectorAll('.dsw-tabdock')) {
          const strip = dock.querySelector('[data-conversation-tabs]')
          const column = document.querySelector('[data-conversation-session]')
          if (strip !== null && column !== null && !column.contains(strip)) {
            column.insertBefore(strip, column.firstChild)
          }
          dock.remove()
        }
         for (const el of document.querySelectorAll('[data-dsh-conversation-float-core-tab]')) el.removeAttribute('data-dsh-conversation-float-core-tab')
        setChromeless(false)
           untilFrame(
          () => {
            const live = liveSession()
            return live !== null && tabIdFor(live) !== null
          },
          () => {
            clearRestoredDock(liveSession())
            scheduleRescueSync()
          },
          3000,
        )
        scheduleRescueSync()

        ctx.effect(() => {
          const dispose = ctx.inject(['layout'], (sub) => {
            layout = sub.layout ?? null
            return () => {
              layout = null
            }
          })
          return dispose
        })

          ctx.effect(() => {
          const dispose = ctx.inject(['sessions'], (sub) => {
            sessions = sub.sessions ?? null
            let off = null
            try {
              if (typeof sessions?.list?.subscribe === 'function') {
                off = sessions.list.subscribe(() => {
                  notifyLayout()
                })
              }
            } catch (error) {
              report('[conversation-float] could not follow the Session list:', error)
            }
            return () => {
              try {
                off?.()
              } catch {
               }
              sessions = null
            }
          })
          return dispose
        })

        ctx.effect(() =>
          ctx.inject(['sidebarRightTabs', 'sidebarRight'], (sub) => {
            sidebarRight = sub.sidebarRight ?? null
               sub.effect(() => {
              try {
                return sub.sidebarRightTabs.register({
                  id: CHAT_ID,
                  kind: CHAT_KIND,
                  title: () => t('conversation'),
                  keepMounted: true,
                })
              } catch (error) {
                window.__dshFloatError = 'tab-type: ' + String(error && (error.stack || error))
                report('[conversation-float] tab type refused:', error)
                return () => {}
              }
            })
            sub.effect(() =>
              sub.slots.inject('sidebar.right.pane.tab', () => {
                try {
                  return sub.slots.register({ name: 'sidebar.right.pane.tab', key: CHAT_ID, locale: NS }, SessionPanel)
                } catch (error) {
                    report('[conversation-float] header-capable body refused, retrying:', error)
                  try {
                    return sub.slots.register({ name: 'sidebar.right.pane.tab', key: CHAT_ID, locale: NS }, SessionPanel)
                  } catch (fallbackError) {
                    window.__dshFloatError = 'body: ' + String(fallbackError && (fallbackError.stack || fallbackError))
                    report('[conversation-float] tab body refused:', fallbackError)
                    return () => {}
                  }
                }
              }),
            )
            return () => {
              sidebarRight = null
              hidePreview()
              detachColumn()
            }
          }),
        )

        window.__dshSessionWindow = {
          open: openFloating,
          findColumn,
          bands,
           moveRight: () => drop('right'),
          moveCentre: () => drop('centre'),
           switchTo: (id) => switchToWindow(id),
           diag() {
            const column = movedColumn
            const page = column === null ? null : column.closest('[data-sidebar-right-session]')
            const scanned = scanColumn()
            return {
              build: window.__dshFloatBuild ?? null,
              followingSession: followingSelection,
              live: liveSession(),
              selected: selectedSession(),
              moved: column === null ? null : {
                connected: column.isConnected,
                session: columnSession(column),
                host: column.closest(`[${WINDOW_ATTR}]`) !== null ? 'window'
                  : column.closest(`[${FLOAT_ATTR}]`) !== null ? 'float'
                    : page !== null ? 'docked' : 'frame',
                page: page === null ? null : page.getAttribute('data-sidebar-right-session'),
                pageVisible: page === null ? null : panelVisible(page),
              },
              scanned: scanned === null ? null : columnSession(scanned),
              columns: document.querySelectorAll('[data-conversation-session]').length,
              windows: windows.size,
              group: group === null ? null : {
                mode: group.mode,
                x: Math.round(group.x * 1000) / 1000,
                y: Math.round(group.y * 1000) / 1000,
                seats: [...group.seats].map(([id, seat]) => ({ id, cells: seat.cells.slice() })),
                edges: groupEdges === null ? null : {
                  v: groupEdges.v.el.style.display !== 'none',
                  h: groupEdges.h.el.style.display !== 'none',
                },
              },
              rescue: {
                rows: rescueRows.size,
                sessions: [...rescueRows.keys()],
                cleared: [...restoredCleared],
              },
              invoked: [...invokedThisRun],
              compat: compatReport(),
              lastError: window.__dshFloatLastError ?? null,
              waits: pendingWaits.size,
            }
          },
           get chips() {
            const out = {}
            for (const [id, win] of windows) out[id] = win.switchChip === undefined ? null : !win.switchChip.hidden && win.switchChip.textContent
            return { top: topWindow(), live: liveSession(), shown: out }
          },
          get preview() {
            return preview === null || preview.zone === null
              ? null
              : { zone: preview.zone, own: preview.own, label: preview.label.textContent }
          },
          get moved() {
            return movedColumn !== null
          },
           get chrome() {
            return { chromeless, retrying: typeof chromeApplyStop === 'function' }
          },
        }
            if (!floatDebugEnabled()) {
          for (const key of ['open', 'moveRight', 'moveCentre', 'switchTo']) {
            delete window.__dshSessionWindow[key]
          }
        }
        ctx.effect(() => {
          const onGroupResize = () => { if (groupMenu !== null && !groupMenu.el.hidden) positionGroupMenu(groupMenu) }
          window.addEventListener('resize', reclampWindows)
          window.addEventListener('resize', scheduleRescueSync)
          window.addEventListener('resize', onGroupResize)
          return () => {
            window.removeEventListener('resize', reclampWindows)
            window.removeEventListener('resize', scheduleRescueSync)
            window.removeEventListener('resize', onGroupResize)
          }
        })

            ctx.effect(() => {
          followSelection()
          return () => stopFollowing()
        })

              ctx.effect(() => {
          const inMain = (node) => node instanceof Element
            && (node.hasAttribute('data-slot')
              || node.closest('[data-slot="main"]') !== null
              || node.querySelector('[data-slot="main"]') !== null)
          const carries = (node) => node instanceof Element
            && (node.hasAttribute('data-conversation-session')
              || node.querySelector('[data-conversation-session]') !== null
              || inMain(node))
               const shape = () => {
            const slot = document.querySelector('[data-slot="main"]')
            const kinds = slot === null ? '' : [...slot.children].map((child) => child.getAttribute('data-slot') ?? child.tagName).join(',')
            return kinds + '|' + (document.querySelector('[data-conversation-session]') === null ? 'none' : 'conversation')
          }
          let seen = shape()
          let lastKick = 0
          const observer = new MutationObserver((records) => {
            let interesting = false
            for (const record of records) {
              if (record.type !== 'childList') continue
              if (inMain(record.target)) { interesting = true; break }
              for (const node of record.addedNodes) if (carries(node)) { interesting = true; break }
              if (interesting) break
              for (const node of record.removedNodes) if (carries(node)) { interesting = true; break }
              if (interesting) break
            }
            if (!interesting) return
            const now = Date.now()
            if (now - lastKick < 200) return
            const next = shape()
            if (next === seen) return
            seen = next
            lastKick = now
            kickLayout(1)
          })
          observer.observe(document.body, { childList: true, subtree: true })
          return () => observer.disconnect()
        })

        ctx.effect(() => () => {
            rescueSyncOff = true
          teardownGroup()
          cancelWaits()
          hidePreview()
          for (const el of document.querySelectorAll(`[${TRANSIT_ATTR}]`)) el.removeAttribute(TRANSIT_ATTR)
          for (const dispose of rescueRows.values()) {
            try { dispose() } catch {   }
          }
          rescueRows.clear()
          detachColumn()
          delete window.__dshSessionWindow
        })
      },
    }
  },
})
