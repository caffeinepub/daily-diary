export type Language = 'ja' | 'en' | 'es' | 'fr' | 'zh' | 'ko';

export const translations = {
  ja: {
    // Common
    save: '保存',
    cancel: 'キャンセル',
    delete: '削除',
    edit: '編集',
    close: '閉じる',
    loading: '読み込み中...',
    saving: '保存中...',
    
    // App
    appName: '日記アプリ',
    appDescription: 'あなたの思い出を記録',
    
    // Auth
    login: 'ログイン',
    logout: 'ログアウト',
    loginDescription: 'Internet Identityでログインして、プライベートな日記を始めましょう',
    
    // Login page features
    featurePrivate: 'プライベート',
    featurePrivateDesc: 'あなたのデータはあなただけのもの',
    featureSecure: 'セキュア',
    featureSecureDesc: 'ブロックチェーン技術',
    featureBeautiful: '美しい',
    featureBeautifulDesc: 'モダンなインターフェース',
    
    // Navigation
    home: 'ホーム',
    write: '書く',
    calendar: 'カレンダー',
    past: '過去',
    search: '検索',
    tags: 'タグ',
    stats: '統計',
    export: 'エクスポート',
    random: 'ランダム',
    settings: '設定',
    
    // Profile Setup
    profileSetup: 'プロフィール設定',
    profileSetupDescription: '日記アプリへようこそ！まずはお名前を教えてください。',
    yourName: 'お名前',
    namePlaceholder: '山田太郎',
    start: '始める',
    
    // Settings
    settingsTitle: '設定',
    settingsDescription: 'アカウントとアプリの設定',
    profileSettings: 'プロフィール設定',
    profileSettingsDescription: 'あなたの基本情報を管理',
    language: '言語',
    languageJa: '日本語',
    languageEn: 'English',
    languageEs: 'Español',
    languageFr: 'Français',
    languageZh: '中文',
    languageKo: '한국어',
    notifications: '通知',
    notificationsDescription: 'アプリからの通知を受け取る',
    theme: 'テーマ',
    themeDescription: '外観モードを選択',
    themeLight: 'ライト',
    themeDark: 'ダーク',
    themeSystem: 'システム',
    saveChanges: '変更を保存',
    aboutApp: 'アプリについて',
    aboutAppDescription: 'バージョン情報',
    version: 'バージョン',
    platform: 'プラットフォーム',
    appInfo: 'このアプリはInternet Computer上で動作する、完全にプライベートな日記アプリです。',
    
    // Home
    homeWelcome: '日記アプリへようこそ',
    totalEntries: '総エントリー数',
    totalEntriesDescription: '記録された思い出',
    thisMonth: '今月のエントリー',
    thisMonthDescription: '継続中',
    keepWriting: '書き続けよう',
    newEntry: '新しいエントリー',
    recentEntries: '最近のエントリー',
    recentEntriesDescription: '最新の5件を表示しています',
    noEntries: 'まだエントリーがありません',
    writeFirstEntry: '最初のエントリーを書く',
    quickActions: 'クイックアクション',
    viewByDate: '日付で振り返る',
    findEntries: 'エントリーを探す',
    checkHabits: '書く習慣を確認',
    rediscover: '思い出を再発見',
    
    // Write
    writeTitle: '新しいエントリー',
    writeDescription: '今日の出来事や思いを記録しましょう',
    entryTitle: 'タイトル',
    entryTitlePlaceholder: '今日のタイトル',
    entryContent: '内容',
    entryContentPlaceholder: 'ここに書き始めてください...',
    entryTags: 'タグ',
    addTag: 'タグを追加',
    tagPlaceholder: 'タグ名',
    createEntry: 'エントリーを作成',
    
    // Calendar
    today: '今日',
    
    // Messages
    profileSaved: 'プロフィールを保存しました',
    profileSaveError: 'プロフィールの保存に失敗しました',
    entryCreated: 'エントリーを作成しました',
    entryCreateError: 'エントリーの作成に失敗しました',
    entryUpdated: 'エントリーを更新しました',
    entryUpdateError: 'エントリーの更新に失敗しました',
    entryDeleted: 'エントリーを削除しました',
    entryDeleteError: 'エントリーの削除に失敗しました',
    tagCreated: 'タグを作成しました',
    tagCreateError: 'タグの作成に失敗しました',
    tagDeleted: 'タグを削除しました',
    tagDeleteError: 'タグの削除に失敗しました',
    
    // Footer
    builtWith: 'Built with',
    using: 'using',
  },
  en: {
    // Common
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    close: 'Close',
    loading: 'Loading...',
    saving: 'Saving...',
    
    // App
    appName: 'Journal App',
    appDescription: 'Record your memories',
    
    // Auth
    login: 'Login',
    logout: 'Logout',
    loginDescription: 'Login with Internet Identity to start your private journal',
    
    // Login page features
    featurePrivate: 'Private',
    featurePrivateDesc: 'Your data is yours alone',
    featureSecure: 'Secure',
    featureSecureDesc: 'Blockchain-powered',
    featureBeautiful: 'Beautiful',
    featureBeautifulDesc: 'Modern interface',
    
    // Navigation
    home: 'Home',
    write: 'Write',
    calendar: 'Calendar',
    past: 'Past',
    search: 'Search',
    tags: 'Tags',
    stats: 'Stats',
    export: 'Export',
    random: 'Random',
    settings: 'Settings',
    
    // Profile Setup
    profileSetup: 'Profile Setup',
    profileSetupDescription: 'Welcome to Journal App! Please tell us your name.',
    yourName: 'Your Name',
    namePlaceholder: 'John Doe',
    start: 'Start',
    
    // Settings
    settingsTitle: 'Settings',
    settingsDescription: 'Manage your account and app settings',
    profileSettings: 'Profile Settings',
    profileSettingsDescription: 'Manage your basic information',
    language: 'Language',
    languageJa: '日本語',
    languageEn: 'English',
    languageEs: 'Español',
    languageFr: 'Français',
    languageZh: '中文',
    languageKo: '한국어',
    notifications: 'Notifications',
    notificationsDescription: 'Receive notifications from the app',
    theme: 'Theme',
    themeDescription: 'Select appearance mode',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSystem: 'System',
    saveChanges: 'Save Changes',
    aboutApp: 'About App',
    aboutAppDescription: 'Version information',
    version: 'Version',
    platform: 'Platform',
    appInfo: 'This app is a completely private journal running on the Internet Computer.',
    
    // Home
    homeWelcome: 'Welcome to Journal App',
    totalEntries: 'Total Entries',
    totalEntriesDescription: 'Recorded memories',
    thisMonth: 'This Month',
    thisMonthDescription: 'Keep going',
    keepWriting: 'Keep Writing',
    newEntry: 'New Entry',
    recentEntries: 'Recent Entries',
    recentEntriesDescription: 'Showing latest 5 entries',
    noEntries: 'No entries yet',
    writeFirstEntry: 'Write your first entry',
    quickActions: 'Quick Actions',
    viewByDate: 'View by date',
    findEntries: 'Find entries',
    checkHabits: 'Check writing habits',
    rediscover: 'Rediscover memories',
    
    // Write
    writeTitle: 'New Entry',
    writeDescription: 'Record today\'s events and thoughts',
    entryTitle: 'Title',
    entryTitlePlaceholder: 'Today\'s title',
    entryContent: 'Content',
    entryContentPlaceholder: 'Start writing here...',
    entryTags: 'Tags',
    addTag: 'Add Tag',
    tagPlaceholder: 'Tag name',
    createEntry: 'Create Entry',
    
    // Calendar
    today: 'Today',
    
    // Messages
    profileSaved: 'Profile saved successfully',
    profileSaveError: 'Failed to save profile',
    entryCreated: 'Entry created successfully',
    entryCreateError: 'Failed to create entry',
    entryUpdated: 'Entry updated successfully',
    entryUpdateError: 'Failed to update entry',
    entryDeleted: 'Entry deleted successfully',
    entryDeleteError: 'Failed to delete entry',
    tagCreated: 'Tag created successfully',
    tagCreateError: 'Failed to create tag',
    tagDeleted: 'Tag deleted successfully',
    tagDeleteError: 'Failed to delete tag',
    
    // Footer
    builtWith: 'Built with',
    using: 'using',
  },
  es: {
    // Common
    save: 'Guardar',
    cancel: 'Cancelar',
    delete: 'Eliminar',
    edit: 'Editar',
    close: 'Cerrar',
    loading: 'Cargando...',
    saving: 'Guardando...',
    
    // App
    appName: 'Diario Personal',
    appDescription: 'Registra tus recuerdos',
    
    // Auth
    login: 'Iniciar sesión',
    logout: 'Cerrar sesión',
    loginDescription: 'Inicia sesión con Internet Identity para comenzar tu diario privado',
    
    // Login page features
    featurePrivate: 'Privado',
    featurePrivateDesc: 'Tus datos son solo tuyos',
    featureSecure: 'Seguro',
    featureSecureDesc: 'Impulsado por blockchain',
    featureBeautiful: 'Hermoso',
    featureBeautifulDesc: 'Interfaz moderna',
    
    // Navigation
    home: 'Inicio',
    write: 'Escribir',
    calendar: 'Calendario',
    past: 'Pasado',
    search: 'Buscar',
    tags: 'Etiquetas',
    stats: 'Estadísticas',
    export: 'Exportar',
    random: 'Aleatorio',
    settings: 'Configuración',
    
    // Profile Setup
    profileSetup: 'Configuración de perfil',
    profileSetupDescription: '¡Bienvenido al Diario Personal! Por favor, dinos tu nombre.',
    yourName: 'Tu nombre',
    namePlaceholder: 'Juan Pérez',
    start: 'Comenzar',
    
    // Settings
    settingsTitle: 'Configuración',
    settingsDescription: 'Administra tu cuenta y configuración de la aplicación',
    profileSettings: 'Configuración de perfil',
    profileSettingsDescription: 'Administra tu información básica',
    language: 'Idioma',
    languageJa: '日本語',
    languageEn: 'English',
    languageEs: 'Español',
    languageFr: 'Français',
    languageZh: '中文',
    languageKo: '한국어',
    notifications: 'Notificaciones',
    notificationsDescription: 'Recibir notificaciones de la aplicación',
    theme: 'Tema',
    themeDescription: 'Selecciona el modo de apariencia',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    themeSystem: 'Sistema',
    saveChanges: 'Guardar cambios',
    aboutApp: 'Acerca de la aplicación',
    aboutAppDescription: 'Información de versión',
    version: 'Versión',
    platform: 'Plataforma',
    appInfo: 'Esta aplicación es un diario completamente privado que funciona en Internet Computer.',
    
    // Home
    homeWelcome: 'Bienvenido al Diario Personal',
    totalEntries: 'Entradas totales',
    totalEntriesDescription: 'Recuerdos registrados',
    thisMonth: 'Este mes',
    thisMonthDescription: 'Sigue adelante',
    keepWriting: 'Sigue escribiendo',
    newEntry: 'Nueva entrada',
    recentEntries: 'Entradas recientes',
    recentEntriesDescription: 'Mostrando las últimas 5 entradas',
    noEntries: 'Aún no hay entradas',
    writeFirstEntry: 'Escribe tu primera entrada',
    quickActions: 'Acciones rápidas',
    viewByDate: 'Ver por fecha',
    findEntries: 'Buscar entradas',
    checkHabits: 'Revisar hábitos de escritura',
    rediscover: 'Redescubrir recuerdos',
    
    // Write
    writeTitle: 'Nueva entrada',
    writeDescription: 'Registra los eventos y pensamientos de hoy',
    entryTitle: 'Título',
    entryTitlePlaceholder: 'Título de hoy',
    entryContent: 'Contenido',
    entryContentPlaceholder: 'Comienza a escribir aquí...',
    entryTags: 'Etiquetas',
    addTag: 'Agregar etiqueta',
    tagPlaceholder: 'Nombre de etiqueta',
    createEntry: 'Crear entrada',
    
    // Calendar
    today: 'Hoy',
    
    // Messages
    profileSaved: 'Perfil guardado exitosamente',
    profileSaveError: 'Error al guardar el perfil',
    entryCreated: 'Entrada creada exitosamente',
    entryCreateError: 'Error al crear la entrada',
    entryUpdated: 'Entrada actualizada exitosamente',
    entryUpdateError: 'Error al actualizar la entrada',
    entryDeleted: 'Entrada eliminada exitosamente',
    entryDeleteError: 'Error al eliminar la entrada',
    tagCreated: 'Etiqueta creada exitosamente',
    tagCreateError: 'Error al crear la etiqueta',
    tagDeleted: 'Etiqueta eliminada exitosamente',
    tagDeleteError: 'Error al eliminar la etiqueta',
    
    // Footer
    builtWith: 'Construido con',
    using: 'usando',
  },
  fr: {
    // Common
    save: 'Enregistrer',
    cancel: 'Annuler',
    delete: 'Supprimer',
    edit: 'Modifier',
    close: 'Fermer',
    loading: 'Chargement...',
    saving: 'Enregistrement...',
    
    // App
    appName: 'Journal Personnel',
    appDescription: 'Enregistrez vos souvenirs',
    
    // Auth
    login: 'Se connecter',
    logout: 'Se déconnecter',
    loginDescription: 'Connectez-vous avec Internet Identity pour commencer votre journal privé',
    
    // Login page features
    featurePrivate: 'Privé',
    featurePrivateDesc: 'Vos données vous appartiennent',
    featureSecure: 'Sécurisé',
    featureSecureDesc: 'Propulsé par blockchain',
    featureBeautiful: 'Magnifique',
    featureBeautifulDesc: 'Interface moderne',
    
    // Navigation
    home: 'Accueil',
    write: 'Écrire',
    calendar: 'Calendrier',
    past: 'Passé',
    search: 'Rechercher',
    tags: 'Étiquettes',
    stats: 'Statistiques',
    export: 'Exporter',
    random: 'Aléatoire',
    settings: 'Paramètres',
    
    // Profile Setup
    profileSetup: 'Configuration du profil',
    profileSetupDescription: 'Bienvenue dans Journal Personnel ! Veuillez nous indiquer votre nom.',
    yourName: 'Votre nom',
    namePlaceholder: 'Jean Dupont',
    start: 'Commencer',
    
    // Settings
    settingsTitle: 'Paramètres',
    settingsDescription: 'Gérez votre compte et les paramètres de l\'application',
    profileSettings: 'Paramètres du profil',
    profileSettingsDescription: 'Gérez vos informations de base',
    language: 'Langue',
    languageJa: '日本語',
    languageEn: 'English',
    languageEs: 'Español',
    languageFr: 'Français',
    languageZh: '中文',
    languageKo: '한국어',
    notifications: 'Notifications',
    notificationsDescription: 'Recevoir des notifications de l\'application',
    theme: 'Thème',
    themeDescription: 'Sélectionnez le mode d\'apparence',
    themeLight: 'Clair',
    themeDark: 'Sombre',
    themeSystem: 'Système',
    saveChanges: 'Enregistrer les modifications',
    aboutApp: 'À propos de l\'application',
    aboutAppDescription: 'Informations sur la version',
    version: 'Version',
    platform: 'Plateforme',
    appInfo: 'Cette application est un journal entièrement privé fonctionnant sur Internet Computer.',
    
    // Home
    homeWelcome: 'Bienvenue dans Journal Personnel',
    totalEntries: 'Entrées totales',
    totalEntriesDescription: 'Souvenirs enregistrés',
    thisMonth: 'Ce mois-ci',
    thisMonthDescription: 'Continuez',
    keepWriting: 'Continuez à écrire',
    newEntry: 'Nouvelle entrée',
    recentEntries: 'Entrées récentes',
    recentEntriesDescription: 'Affichage des 5 dernières entrées',
    noEntries: 'Aucune entrée pour le moment',
    writeFirstEntry: 'Écrivez votre première entrée',
    quickActions: 'Actions rapides',
    viewByDate: 'Voir par date',
    findEntries: 'Rechercher des entrées',
    checkHabits: 'Vérifier les habitudes d\'écriture',
    rediscover: 'Redécouvrir les souvenirs',
    
    // Write
    writeTitle: 'Nouvelle entrée',
    writeDescription: 'Enregistrez les événements et pensées d\'aujourd\'hui',
    entryTitle: 'Titre',
    entryTitlePlaceholder: 'Titre d\'aujourd\'hui',
    entryContent: 'Contenu',
    entryContentPlaceholder: 'Commencez à écrire ici...',
    entryTags: 'Étiquettes',
    addTag: 'Ajouter une étiquette',
    tagPlaceholder: 'Nom de l\'étiquette',
    createEntry: 'Créer une entrée',
    
    // Calendar
    today: 'Aujourd\'hui',
    
    // Messages
    profileSaved: 'Profil enregistré avec succès',
    profileSaveError: 'Échec de l\'enregistrement du profil',
    entryCreated: 'Entrée créée avec succès',
    entryCreateError: 'Échec de la création de l\'entrée',
    entryUpdated: 'Entrée mise à jour avec succès',
    entryUpdateError: 'Échec de la mise à jour de l\'entrée',
    entryDeleted: 'Entrée supprimée avec succès',
    entryDeleteError: 'Échec de la suppression de l\'entrée',
    tagCreated: 'Étiquette créée avec succès',
    tagCreateError: 'Échec de la création de l\'étiquette',
    tagDeleted: 'Étiquette supprimée avec succès',
    tagDeleteError: 'Échec de la suppression de l\'étiquette',
    
    // Footer
    builtWith: 'Construit avec',
    using: 'en utilisant',
  },
  zh: {
    // Common
    save: '保存',
    cancel: '取消',
    delete: '删除',
    edit: '编辑',
    close: '关闭',
    loading: '加载中...',
    saving: '保存中...',
    
    // App
    appName: '日记应用',
    appDescription: '记录你的回忆',
    
    // Auth
    login: '登录',
    logout: '退出登录',
    loginDescription: '使用 Internet Identity 登录以开始你的私人日记',
    
    // Login page features
    featurePrivate: '私密',
    featurePrivateDesc: '你的数据只属于你',
    featureSecure: '安全',
    featureSecureDesc: '区块链技术',
    featureBeautiful: '美观',
    featureBeautifulDesc: '现代化界面',
    
    // Navigation
    home: '首页',
    write: '写作',
    calendar: '日历',
    past: '过去',
    search: '搜索',
    tags: '标签',
    stats: '统计',
    export: '导出',
    random: '随机',
    settings: '设置',
    
    // Profile Setup
    profileSetup: '个人资料设置',
    profileSetupDescription: '欢迎使用日记应用！请告诉我们你的名字。',
    yourName: '你的名字',
    namePlaceholder: '张三',
    start: '开始',
    
    // Settings
    settingsTitle: '设置',
    settingsDescription: '管理你的账户和应用设置',
    profileSettings: '个人资料设置',
    profileSettingsDescription: '管理你的基本信息',
    language: '语言',
    languageJa: '日本語',
    languageEn: 'English',
    languageEs: 'Español',
    languageFr: 'Français',
    languageZh: '中文',
    languageKo: '한국어',
    notifications: '通知',
    notificationsDescription: '接收应用通知',
    theme: '主题',
    themeDescription: '选择外观模式',
    themeLight: '浅色',
    themeDark: '深色',
    themeSystem: '系统',
    saveChanges: '保存更改',
    aboutApp: '关于应用',
    aboutAppDescription: '版本信息',
    version: '版本',
    platform: '平台',
    appInfo: '这是一个运行在 Internet Computer 上的完全私密的日记应用。',
    
    // Home
    homeWelcome: '欢迎使用日记应用',
    totalEntries: '总条目数',
    totalEntriesDescription: '记录的回忆',
    thisMonth: '本月',
    thisMonthDescription: '继续加油',
    keepWriting: '继续写作',
    newEntry: '新条目',
    recentEntries: '最近的条目',
    recentEntriesDescription: '显示最新的 5 条',
    noEntries: '还没有条目',
    writeFirstEntry: '写下你的第一条',
    quickActions: '快速操作',
    viewByDate: '按日期查看',
    findEntries: '查找条目',
    checkHabits: '检查写作习惯',
    rediscover: '重新发现回忆',
    
    // Write
    writeTitle: '新条目',
    writeDescription: '记录今天的事件和想法',
    entryTitle: '标题',
    entryTitlePlaceholder: '今天的标题',
    entryContent: '内容',
    entryContentPlaceholder: '在这里开始写作...',
    entryTags: '标签',
    addTag: '添加标签',
    tagPlaceholder: '标签名称',
    createEntry: '创建条目',
    
    // Calendar
    today: '今天',
    
    // Messages
    profileSaved: '个人资料保存成功',
    profileSaveError: '保存个人资料失败',
    entryCreated: '条目创建成功',
    entryCreateError: '创建条目失败',
    entryUpdated: '条目更新成功',
    entryUpdateError: '更新条目失败',
    entryDeleted: '条目删除成功',
    entryDeleteError: '删除条目失败',
    tagCreated: '标签创建成功',
    tagCreateError: '创建标签失败',
    tagDeleted: '标签删除成功',
    tagDeleteError: '删除标签失败',
    
    // Footer
    builtWith: '用',
    using: '构建，使用',
  },
  ko: {
    // Common
    save: '저장',
    cancel: '취소',
    delete: '삭제',
    edit: '편집',
    close: '닫기',
    loading: '로딩 중...',
    saving: '저장 중...',
    
    // App
    appName: '일기 앱',
    appDescription: '추억을 기록하세요',
    
    // Auth
    login: '로그인',
    logout: '로그아웃',
    loginDescription: 'Internet Identity로 로그인하여 개인 일기를 시작하세요',
    
    // Login page features
    featurePrivate: '비공개',
    featurePrivateDesc: '당신의 데이터는 당신만의 것',
    featureSecure: '안전',
    featureSecureDesc: '블록체인 기반',
    featureBeautiful: '아름다운',
    featureBeautifulDesc: '현대적인 인터페이스',
    
    // Navigation
    home: '홈',
    write: '작성',
    calendar: '캘린더',
    past: '과거',
    search: '검색',
    tags: '태그',
    stats: '통계',
    export: '내보내기',
    random: '랜덤',
    settings: '설정',
    
    // Profile Setup
    profileSetup: '프로필 설정',
    profileSetupDescription: '일기 앱에 오신 것을 환영합니다! 이름을 알려주세요.',
    yourName: '이름',
    namePlaceholder: '홍길동',
    start: '시작',
    
    // Settings
    settingsTitle: '설정',
    settingsDescription: '계정 및 앱 설정 관리',
    profileSettings: '프로필 설정',
    profileSettingsDescription: '기본 정보 관리',
    language: '언어',
    languageJa: '日本語',
    languageEn: 'English',
    languageEs: 'Español',
    languageFr: 'Français',
    languageZh: '中文',
    languageKo: '한국어',
    notifications: '알림',
    notificationsDescription: '앱에서 알림 받기',
    theme: '테마',
    themeDescription: '외관 모드 선택',
    themeLight: '라이트',
    themeDark: '다크',
    themeSystem: '시스템',
    saveChanges: '변경사항 저장',
    aboutApp: '앱 정보',
    aboutAppDescription: '버전 정보',
    version: '버전',
    platform: '플랫폼',
    appInfo: '이 앱은 Internet Computer에서 실행되는 완전히 비공개 일기 앱입니다.',
    
    // Home
    homeWelcome: '일기 앱에 오신 것을 환영합니다',
    totalEntries: '총 항목 수',
    totalEntriesDescription: '기록된 추억',
    thisMonth: '이번 달',
    thisMonthDescription: '계속 진행 중',
    keepWriting: '계속 작성하기',
    newEntry: '새 항목',
    recentEntries: '최근 항목',
    recentEntriesDescription: '최신 5개 표시',
    noEntries: '아직 항목이 없습니다',
    writeFirstEntry: '첫 번째 항목 작성하기',
    quickActions: '빠른 작업',
    viewByDate: '날짜별로 보기',
    findEntries: '항목 찾기',
    checkHabits: '작성 습관 확인',
    rediscover: '추억 재발견',
    
    // Write
    writeTitle: '새 항목',
    writeDescription: '오늘의 사건과 생각을 기록하세요',
    entryTitle: '제목',
    entryTitlePlaceholder: '오늘의 제목',
    entryContent: '내용',
    entryContentPlaceholder: '여기에 작성을 시작하세요...',
    entryTags: '태그',
    addTag: '태그 추가',
    tagPlaceholder: '태그 이름',
    createEntry: '항목 만들기',
    
    // Calendar
    today: '오늘',
    
    // Messages
    profileSaved: '프로필이 성공적으로 저장되었습니다',
    profileSaveError: '프로필 저장 실패',
    entryCreated: '항목이 성공적으로 생성되었습니다',
    entryCreateError: '항목 생성 실패',
    entryUpdated: '항목이 성공적으로 업데이트되었습니다',
    entryUpdateError: '항목 업데이트 실패',
    entryDeleted: '항목이 성공적으로 삭제되었습니다',
    entryDeleteError: '항목 삭제 실패',
    tagCreated: '태그가 성공적으로 생성되었습니다',
    tagCreateError: '태그 생성 실패',
    tagDeleted: '태그가 성공적으로 삭제되었습니다',
    tagDeleteError: '태그 삭제 실패',
    
    // Footer
    builtWith: '다음으로 제작됨',
    using: '사용',
  },
};

export function getBrowserLanguage(): Language {
  const browserLang = navigator.language.toLowerCase();
  if (browserLang.startsWith('ja')) {
    return 'ja';
  } else if (browserLang.startsWith('es')) {
    return 'es';
  } else if (browserLang.startsWith('fr')) {
    return 'fr';
  } else if (browserLang.startsWith('zh')) {
    return 'zh';
  } else if (browserLang.startsWith('ko')) {
    return 'ko';
  }
  return 'en';
}

export function useTranslation(lang: Language) {
  return translations[lang];
}
