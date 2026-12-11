// Canonical setup copy. Edit here; App, website and Markdown consume this data.
export const claudeDirectoryUrl = 'https://claude.ai/directory/backlane-production';
// TODO: replace with the direct link to the Backlane listing once known.
export const chatgptPluginUrl = 'https://chatgpt.com/plugins';

export const setupContent = {
  "de": {
    "steps": [
      [
        "Backlane-Account erstellen",
        "Erstelle deinen Backlane-Account oder melde dich an und wähle deine Organisation. Zum Ausprobieren brauchst du keine eigenen OTTO-Zugangsdaten."
      ],
      [
        "Demo ausprobieren oder Marktplatz verbinden",
        "Folge dem Einrichtungsassistenten bis zur Marktplatz-Auswahl und wähle „Erstmal mit Demo-Daten ausprobieren“. Der OTTO-Demo-Shop liefert fiktive Beispieldaten. Alternativ kannst du hier deinen eigenen Seller-Account verbinden."
      ],
      [
        "KI-Assistenten anbinden",
        "Verbinde Backlane mit ChatGPT, Claude, Cursor oder VS Code, melde dich an und starte deinen ersten Chat."
      ]
    ],
    "guideTitle": "Backlane als MCP-Server verbinden.",
    "guideIntro": "Probiere Backlane mit dem OTTO-Demo-Shop und fiktiven Beispieldaten aus – ohne eigene OTTO-Zugangsdaten. Du brauchst einen Backlane-Account und einen verbundenen KI-Assistenten. In Claude und ChatGPT wählst du Backlane direkt im Verzeichnis aus; für andere MCP-Clients findest du hier die Verbindungsdaten.",
    "serverUrlLabel": "MCP-Server-URL",
    "copyUrl": "URL kopieren",
    "copyConfig": "Konfiguration kopieren",
    "copyCommand": "Befehl kopieren",
    "setupCopyFailed": "Automatisches Kopieren ist nicht möglich. Bitte markiere und kopiere den Text direkt.",
    "clientLabel": "KI-Assistent wählen",
    "configNote": "Schon eine Konfiguration vorhanden? Ergänze nur den backlane-Eintrag und behalte deine anderen Server bei.",
    "claudeCodeTitle": "Du nutzt Claude Code?",
    "claudeCodeIntro": "Führe diesen Befehl im Terminal aus. Öffne danach /mcp in Claude Code und melde dich bei Backlane an.",
    "clientSteps": {
      "chatgpt": [
        [
          "Backlane im Plugin-Verzeichnis öffnen",
          "Öffne den verlinkten Eintrag „Backlane“ im Plugin-Verzeichnis von ChatGPT oder suche dort nach diesem Namen. Für diesen Weg musst du keinen eigenen MCP-Server anlegen und keine Server-URL eintragen."
        ],
        [
          "Installieren & anmelden",
          "Wähle „Plugin installieren“ und schließe die Anmeldung mit deinem Backlane-Account ab."
        ],
        [
          "Im Chat auswählen",
          "Starte einen neuen Chat, wähle Backlane über @ aus und frage nach deinen verbundenen Marktplätzen."
        ],
        [
          "Alternative: eigener MCP-Server",
          "Nur falls der Eintrag nicht verfügbar ist: Öffne das Plugin-Verzeichnis → Hinzufügen → Eigenen MCP-Server hinzufügen. Trage die Verbindungsdaten unten ein; die erweiterten OAuth-Einstellungen werden automatisch erkannt. Wähle „Als Plugin erstellen“ und installiere Backlane danach aus deinen persönlichen Plugins."
        ]
      ],
      "claude": [
        [
          "Backlane im Claude-Verzeichnis auswählen",
          "Öffne den verlinkten Eintrag „backlane production“ im Claude-Verzeichnis oder suche dort nach diesem Namen. Wähle den Community-Konnektor von shopvibes aus. Für diesen Weg musst du keinen eigenen Konnektor anlegen und keine Server-URL eintragen."
        ],
        [
          "Verbinden & anmelden",
          "Melde dich bei Claude an, falls nötig, und füge den Konnektor hinzu bzw. wähle „Verbinden“. Schließe die Anmeldung mit deinem Backlane-Account ab. In Team-Workspaces kann eine Freigabe durch ein berechtigtes Mitglied erforderlich sein."
        ],
        [
          "Im Chat aktivieren",
          "Aktiviere Backlane im Chat unter + → Connectors und frage nach deinen verbundenen Marktplätzen."
        ],
        [
          "Alternative: eigener Konnektor",
          "Nur wenn der Verzeichniseintrag nicht verfügbar ist: Öffne Customize → Connectors → + Add → Add custom connector. Trage Backlane und die MCP-Server-URL aus diesen Verbindungsdaten ein, prüfe die erkannten OAuth-Einstellungen und melde dich an. In Team-Workspaces muss ein berechtigtes Mitglied den eigenen Konnektor zuerst in den Organisationseinstellungen hinzufügen."
        ]
      ],
      "cursor": [
        [
          "Konfiguration öffnen",
          "Öffne die Datei ~/.cursor/mcp.json. Lege sie an, falls sie noch nicht existiert."
        ],
        [
          "Backlane eintragen",
          "Kopiere die Konfiguration und speichere sie in der Datei. Bei vorhandenen Servern ergänzt du den backlane-Eintrag."
        ],
        [
          "Anmelden & nutzen",
          "Öffne die MCP-Einstellungen in Cursor und melde dich für Backlane an. Danach kannst du Backlane im Agent-Chat nutzen."
        ]
      ],
      "vscode": [
        [
          "Server hinzufügen",
          "Öffne .vscode/mcp.json in deinem Projekt oder nutze den Befehl „MCP: Add Server“ und wähle HTTP."
        ],
        [
          "Konfiguration speichern",
          "Ergänze die Konfiguration in der Datei. Beim Einrichten per Befehl gibst du die Server-URL von oben und den Namen backlane an."
        ],
        [
          "Starten & anmelden",
          "Klicke beim Server auf „Start“ und melde dich bei Backlane an. Nutze die Verbindung anschließend in GitHub Copilot."
        ]
      ],
      "claudeCode": [
        [
          "Befehl ausführen",
          "Führe den Befehl unten im Terminal aus."
        ],
        [
          "Backlane anmelden",
          "Öffne /mcp in Claude Code, wähle backlane und schließe die Anmeldung im Browser ab."
        ],
        [
          "Verbindung prüfen",
          "Frage nach deinen verbundenen Marktplätzen."
        ]
      ]
    },
    "guideNote": "In Team-Workspaces kann eine Freigabe durch einen Administrator erforderlich sein. Menübezeichnungen und Verfügbarkeit hängen vom KI-Anbieter ab.",
    "agentInstructions": `Frage mich zuerst, welchen KI-Assistenten ich nutze, ob ich bereits einen Backlane-Account habe und ob ich den OTTO-Demo-Shop ausprobieren oder einen eigenen Marktplatz verbinden möchte. Biete den Demo-Shop mit fiktiven Beispieldaten ausdrücklich als Einstieg ohne eigene OTTO-Zugangsdaten an. Begleite mich Schritt für Schritt: Account erstellen oder anmelden und im Einrichtungsassistenten bei der Marktplatz-Auswahl „Erstmal mit Demo-Daten ausprobieren“ wählen. Einen eigenen Seller-Account verbinde ich nur, wenn ich eigene Daten nutzen möchte; frage nie nach Zugangsdaten im Chat. Für Claude Web oder Desktop wähle den vorhandenen Community-Konnektor „backlane production“ von shopvibes im Claude-Verzeichnis: ${claudeDirectoryUrl}. Führe mich durch das Hinzufügen, die Anmeldung bei Backlane und die Aktivierung im Chat. Nutze einen eigenen Claude-Konnektor mit Server-URL nur als Alternative, wenn der Eintrag nicht verfügbar ist; beachte die Workspace-Freigaben. Für ChatGPT installiere das Backlane-Plugin aus dem Plugin-Verzeichnis von ChatGPT (${chatgptPluginUrl}) und melde dich bei Backlane an; lege einen eigenen MCP-Server nur an, wenn der Eintrag nicht verfügbar ist. Für Claude Code und andere MCP-Clients nutze deren eigene Anleitung und schließe die OAuth-Anmeldung ab. Die MCP-Server-URL unten gehört bei manueller Einrichtung in die Verbindungseinstellungen; sie ist keine Webseite zum Öffnen. Das Einfügen dieses Prompts allein stellt noch keine Verbindung her. Prüfe danach mit list_integrations die Verbindung. Wenn ich die Demo wähle, genügt eine aktive Verbindung mit demo: true, auch wenn OTTO insgesamt als not_connected erscheint. Nutze ausschließlich deren zurückgegebene Verbindungs-ID, um Artikel mit weniger als 10 Stück Bestand samt SKU und Bestand aufsteigend zu zeigen. Kennzeichne die Antwort als fiktive Beispieldaten und ändere keine Daten. Fehlt eine aktive Demo-Verbindung, hilf mir bei der Demo-Auswahl in Backlane; verwende nicht ersatzweise echte Shop-Daten.`,
    "details": {
      "checked": "Grundanleitungen geprüft: 23. Oktober 2026. Claude-Verzeichniseintrag und Konnektor-Anleitung geprüft: 2. November 2026. Demo-Einstieg mit der App abgeglichen: 7. Dezember 2026. Öffentlich zugänglich, ohne Anmeldung.",
      "guidanceTitle": "Hinweise für KI-Assistenten",
      "prerequisitesTitle": "Voraussetzungen",
      "prerequisites": "Mit dem OTTO-Demo-Shop kannst du Backlane ohne eigene OTTO-Zugangsdaten ausprobieren. Er enthält fiktive Beispieldaten. Du brauchst dafür einen Backlane-Account und einen KI-Client, der Remote-MCP mit OAuth unterstützt. Zugriff auf einen eigenen Seller-Account brauchst du erst für deine eigenen Marktplatzdaten. Zugangsdaten werden im jeweiligen Anmelde- oder Verbindungsdialog eingegeben, nicht in den Chat kopiert.",
      "connectionTitle": "Verbindungsdaten",
      "endpointNote": "Transport: Streamable HTTP. Authentifizierung: OAuth. Die MCP-Server-URL ist ein technischer Endpunkt für die Client-Konfiguration. Ein 401 beim Öffnen im Browser ohne Anmeldung ist zu erwarten und kein Verbindungstest.",
      "stepsTitle": "Einrichtung",
      "docsLabel": "Offizielle Anleitung",
      "verifyTitle": "Verbindung prüfen",
      "verifyPrompt": "Welche Marktplätze habe ich mit Backlane verbunden?",
      "verifyText": "Lass deinen KI-Assistenten dafür das Backlane-Tool list_integrations aufrufen. Ein erfolgreicher Tool-Aufruf bestätigt die MCP-Verbindung. Für die Demo genügt der aktive „Demo shop (sample data)“. OTTO kann dabei insgesamt als nicht verbunden erscheinen, weil kein eigener Seller-Account verbunden ist. Das verhindert Demo-Abfragen nicht. Fehlt die Demo-Verbindung, wähle ohne eigenen verbundenen Marktplatz im Backlane-Einrichtungsassistenten „Erstmal mit Demo-Daten ausprobieren“. Eine vorhandene deaktivierte Demo-Verbindung kann ein Admin wieder aktivieren. Prüfe danach erneut. Eine leere Verbindungsliste ist kein MCP-Verbindungsfehler.",
      "troubleshootingTitle": "Wenn etwas fehlt",
      "troubleshooting": [
        "Keine Backlane-Tools im Chat: Prüfe, ob das Plugin bzw. der Konnektor installiert, angemeldet und für diesen Chat aktiviert ist. Starte gegebenenfalls einen neuen Chat.",
        "Anmeldung fehlt oder ist abgelaufen: Starte die OAuth-Anmeldung in den Verbindungseinstellungen deines KI-Clients erneut. Ersetze sie nicht durch einen selbst eingetragenen Token.",
        "Der Demo-Shop fehlt: Prüfe die aktive Organisation in Backlane. Ohne eigenen verbundenen Marktplatz kannst du im Einrichtungsassistenten „Erstmal mit Demo-Daten ausprobieren“ wählen. Eine vorhandene deaktivierte Demo-Verbindung kann ein Admin wieder aktivieren. Wenn du einen produktiven Marktplatz verbindest, wird die Demo automatisch deaktiviert. Rufe danach list_integrations erneut auf; wechsle bei einer Demo-Aufgabe nicht ersatzweise zu echten Shop-Daten.",
        "Ein eigener Marktplatz fehlt: Prüfe die aktive Organisation und Verbindung in Backlane. list_integrations liefert Einrichtungs- oder Reparaturlinks. Für Demo-Abfragen brauchst du keinen eigenen Seller-Account. Nach der Einrichtung die Liste erneut abrufen.",
        "Die genannten Menüpunkte fehlen: Prüfe die offizielle Anleitung des Anbieters und die Workspace-Berechtigungen. Frage nach der tatsächlich sichtbaren Oberfläche, statt Menüpfade zu erfinden."
      ],
      "nextTitle": "Nach der Einrichtung",
      "nextText": "list_integrations zeigt Anbindungen und Einrichtungslinks. search erschließt die API-Spezifikation der aktiven Verbindungen. execute führt API-Aufrufe aus und kann Daten ändern. Für die Einrichtung reicht der lesende Verbindungstest.",
      "repositoryTitle": "Öffentliches Agenten-Repository",
      "repositoryIntro": "Das öffentliche Backlane-Repository enthält Setup-Anleitungen, Agenten-Skills und Plugin-Konfigurationen für den gehosteten MCP-Service.",
      "repositorySetupLabel": "Setup-Anleitungen nach KI-Client",
      "repositorySkillLabel": "Backlane-Skill für KI-Agenten",
      "pricingTitle": "Beta und Preis",
      "contactLabel": "Fragen zur Einrichtung",
      "permissionsTitle": "Zugriff und Kontrolle",
      "permissions": [
        "Verbinde nur Seller-Accounts, für die du die nötigen Berechtigungen hast. Dein KI-Assistent nutzt die aktiven Verbindungen deiner Organisation.",
        "Zugangsdaten gibst du ausschließlich in Backlane oder im Anmeldedialog des Anbieters ein. Kopiere keine API-Schlüssel oder Passwörter in den Chat.",
        "Schreibzugriffe lassen sich in den Backlane-Einstellungen für die Organisation deaktivieren. Schreibaktionen werden protokolliert.",
        "Du kannst Marktplatz-Verbindungen in Backlane trennen und den Backlane-Konnektor im KI-Client entfernen. Bei OTTO deinstallierst du zusätzlich die App in Partner Connect, um den Zugriff vollständig zu entziehen."
      ],
      "marketplaces": "Unterstützt werden OTTO Market, Kaufland und die in Backlane angebotenen Mirakl-Marktplätze sowie Mirakl Ads für Sponsored-Products-Werbung. Amazon ist noch nicht verfügbar. Welche Daten und Aktionen möglich sind, hängt von deiner Anbindung und ihren Berechtigungen ab.",
      "examplesTitle": "Deine ersten Aufgaben",
      "examples": [
        {
          "title": "Verbindungen prüfen",
          "prompt": "Welche Marktplätze habe ich mit Backlane verbunden?",
          "result": "Deine aktiven Verbindungen und Hinweise, falls noch etwas fehlt."
        },
        {
          "title": "Bestände im OTTO-Demo-Shop ausprobieren",
          "prompt": "Welche Artikel im OTTO-Demo-Shop haben weniger als 10 Stück Bestand? Zeige SKU und Bestand aufsteigend. Nutze ausschließlich die aktive Demo-Verbindung, kennzeichne alle Ergebnisse als fiktive Beispieldaten und ändere keine Daten.",
          "result": "Eine als fiktive Beispieldaten gekennzeichnete Bestandsübersicht aus dem Demo-Shop. Es werden keine echten Shop-Daten verwendet. Fehlt eine aktive Demo-Verbindung, hilft dir der Assistent zuerst bei deren Auswahl."
        },
        {
          "title": "Offene Bestellungen überblicken",
          "prompt": "Zeige meine offenen Bestellungen auf OTTO Market und welche als Nächstes bearbeitet werden müssen. Ändere keine Daten.",
          "result": "Eine Übersicht auf Basis der verfügbaren Bestell- und Statusdaten."
        },
        {
          "title": "Produktdaten kontrollieren",
          "prompt": "Prüfe meine zuletzt angelegten Produkte auf Kaufland: Welche sind online, und wo meldet die API Fehler? Ändere keine Daten.",
          "result": "Verfügbare Produktstatus und Fehlerhinweise; fehlende Daten werden als solche benannt."
        }
      ]
    },
    "ui": {
      "language": "de",
      "hintTitle": "KI-Assistent verbinden",
      "intro": "Wähle Backlane im Claude-Verzeichnis aus oder nutze die MCP-Server-URL für andere Clients und die manuelle Einrichtung. Dein KI-Assistent sieht die aktiven Verbindungen deiner Organisation.",
      "url": "MCP-Server-URL",
      "copy": "Kopieren",
      "copied": "Kopiert",
      "guide": "Einrichtung für deinen KI-Assistenten",
      "fullGuide": "Ausführliche Dokumentation",
      "docs": "Offizielle Anleitung",
      "plugin": "Alternativ: Plugin mit Backlane-Skill",
      "connectionFields": "Verbindungsdaten",
      "configuration": "Konfiguration"
    }
  },
  "en": {
    "steps": [
      [
        "Create your Backlane account",
        "Create your Backlane account or sign in and select your organisation. You do not need your own OTTO credentials to try it out."
      ],
      [
        "Try the demo or connect your marketplace",
        "Follow the setup wizard to the marketplace selection and choose “Try it with demo data first”. The OTTO demo shop provides fictional sample data. Alternatively, connect your own seller account here."
      ],
      [
        "Connect your AI assistant",
        "Connect Backlane to ChatGPT, Claude, Cursor or VS Code, sign in and start your first chat."
      ]
    ],
    "guideTitle": "Connect Backlane as an MCP server.",
    "guideIntro": "Try Backlane with the OTTO demo shop and fictional sample data, without your own OTTO credentials. You need a Backlane account and a connected AI assistant. In Claude and ChatGPT, select Backlane directly from the directory; connection details for other MCP clients are below.",
    "serverUrlLabel": "MCP server URL",
    "copyUrl": "Copy URL",
    "copyConfig": "Copy configuration",
    "copyCommand": "Copy command",
    "setupCopyFailed": "Automatic copying is unavailable. Please select and copy the text directly.",
    "clientLabel": "Choose your AI assistant",
    "configNote": "Already have a configuration? Add only the backlane entry and keep your existing servers.",
    "claudeCodeTitle": "Using Claude Code?",
    "claudeCodeIntro": "Run this command in your terminal. Then open /mcp in Claude Code and sign in to Backlane.",
    "clientSteps": {
      "chatgpt": [
        [
          "Open Backlane in the plugin directory",
          "Open the linked “Backlane” listing in ChatGPT's plugin directory, or search the directory for that name. This route does not require adding a custom MCP server or entering a server URL."
        ],
        [
          "Install & sign in",
          "Install the plugin and complete sign-in with your Backlane account."
        ],
        [
          "Select it in chat",
          "Start a new chat, select Backlane with @ and ask which marketplaces you have connected."
        ],
        [
          "Alternative: custom MCP server",
          "Only if the listing is unavailable: open the plugin directory → Add → Add custom MCP server. Enter the connection details below; advanced OAuth settings are discovered automatically. Choose “Create as a plugin”, then install Backlane from your personal plugins."
        ]
      ],
      "claude": [
        [
          "Select Backlane in the Claude directory",
          "Open the linked “backlane production” listing in the Claude directory, or search the directory for that name. Select the community connector by shopvibes. This route does not require creating a custom connector or entering a server URL."
        ],
        [
          "Connect & sign in",
          "Sign in to Claude if needed, then add the connector or choose “Connect”. Complete sign-in with your Backlane account. Team workspaces may require approval from an authorised member."
        ],
        [
          "Enable it in chat",
          "Enable Backlane under + → Connectors in chat and ask which marketplaces you have connected."
        ],
        [
          "Alternative: custom connector",
          "Only if the directory listing is unavailable: open Customize → Connectors → + Add → Add custom connector. Enter Backlane and the MCP server URL from these connection details, review the detected OAuth settings and sign in. In team workspaces, an authorised member must first add the custom connector in organisation settings."
        ]
      ],
      "cursor": [
        [
          "Open the configuration",
          "Open ~/.cursor/mcp.json. Create the file if it does not exist yet."
        ],
        [
          "Add Backlane",
          "Copy the configuration and save it in the file. If you already have servers, add the backlane entry."
        ],
        [
          "Sign in & use it",
          "Open the MCP settings in Cursor and sign in to Backlane. You can then use Backlane in Agent chat."
        ]
      ],
      "vscode": [
        [
          "Add a server",
          "Open .vscode/mcp.json in your project, or run “MCP: Add Server” and choose HTTP."
        ],
        [
          "Save the configuration",
          "Add the configuration to the file. When using the command, enter the server URL above and the name backlane."
        ],
        [
          "Start & sign in",
          "Click “Start” for the server and sign in to Backlane. Then use the connection in GitHub Copilot."
        ]
      ],
      "claudeCode": [
        [
          "Run the command",
          "Run the command below in your terminal."
        ],
        [
          "Sign in to Backlane",
          "Open /mcp in Claude Code, select backlane and complete sign-in in your browser."
        ],
        [
          "Check the connection",
          "Ask which marketplaces are connected."
        ]
      ]
    },
    "guideNote": "Team workspaces may require administrator approval. Menu labels and availability depend on your AI provider.",
    "agentInstructions": `First ask which AI assistant I use, whether I already have a Backlane account and whether I want to try the OTTO demo shop or connect my own marketplace. Explicitly offer the demo shop with fictional sample data as a way to start without my own OTTO credentials. Guide me step by step: create an account or sign in and choose “Try it with demo data first” at the marketplace selection in the setup wizard. I only connect a seller account if I want to use my own data; never ask for credentials in chat. For Claude web or desktop, select the existing “backlane production” community connector by shopvibes in the Claude directory: ${claudeDirectoryUrl}. Guide me through adding it, signing in to Backlane and enabling it in chat. Use a custom Claude connector with a server URL only as an alternative if the listing is unavailable; respect workspace approvals. For ChatGPT, install the Backlane plugin from ChatGPT's plugin directory (${chatgptPluginUrl}) and sign in to Backlane; add a custom MCP server only if the listing is unavailable. For Claude Code and other MCP clients, use their own instructions and complete OAuth sign-in. For manual setup, the MCP server URL below belongs in the connection settings; it is not a web page to open. Pasting this prompt alone does not establish a connection. Then check the connection with list_integrations. If I choose the demo, an active connection with demo: true is sufficient even if OTTO's overall state is not_connected. Use only its returned connection ID to show items with fewer than 10 units in stock, listing SKU and stock in ascending order. Label the answer as fictional sample data and do not change any data. If no active demo connection is available, help me choose the demo in Backlane; do not fall back to real shop data.`,
    "details": {
      "checked": "Base instructions checked: 23 October 2026. Claude directory listing and connector instructions checked: 2 November 2026. Demo entry checked against the app: 7 December 2026. Publicly accessible, no sign-in required.",
      "guidanceTitle": "Guidance for AI assistants",
      "prerequisitesTitle": "Prerequisites",
      "prerequisites": "The OTTO demo shop lets you try Backlane without your own OTTO credentials. It contains fictional sample data. You need a Backlane account and an AI client that supports remote MCP with OAuth. Access to a seller account is only required when you want to use your own marketplace data. Enter credentials in the relevant sign-in or connection dialog, not in chat.",
      "connectionTitle": "Connection details",
      "endpointNote": "Transport: Streamable HTTP. Authentication: OAuth. The MCP server URL is a technical endpoint for client configuration. A 401 when opening it in a browser without signing in is expected and is not a connection test.",
      "stepsTitle": "Setup",
      "docsLabel": "Official instructions",
      "verifyTitle": "Check the connection",
      "verifyPrompt": "Which marketplaces have I connected to Backlane?",
      "verifyText": "Ask your AI assistant to call Backlane's list_integrations tool. A successful tool call confirms the MCP connection. An active “Demo shop (sample data)” is sufficient for the demo. OTTO may still appear as not connected overall because no seller account of your own is connected. This does not prevent demo queries. If the demo connection is missing and you have not connected your own marketplace, choose “Try it with demo data first” in Backlane's setup wizard. An admin can reactivate an existing disabled demo connection. Check again afterwards. An empty connection list is not an MCP connection failure.",
      "troubleshootingTitle": "If something is missing",
      "troubleshooting": [
        "No Backlane tools in chat: Check that the plugin or connector is installed, signed in and enabled for this chat. Start a new chat if needed.",
        "Missing or expired sign-in: Restart OAuth sign-in in your AI client's connection settings. Do not replace it with a manually entered token.",
        "The demo shop is missing: Check the active organisation in Backlane. If you have not connected your own marketplace, choose “Try it with demo data first” in the setup wizard. An admin can reactivate an existing disabled demo connection. Connecting a production marketplace automatically disables the demo. Call list_integrations again afterwards; do not fall back to real shop data for a demo task.",
        "Your own marketplace is missing: Check the active organisation and connection in Backlane. list_integrations provides setup or repair links. Demo queries do not require your own seller account. Fetch the list again after setup.",
        "Menu items are missing: Check the provider's official instructions and workspace permissions. Ask about the interface actually shown instead of inventing menu paths."
      ],
      "nextTitle": "After setup",
      "nextText": "list_integrations shows connections and setup links. search explores the API specification of active connections. execute performs API calls and can change data. The read-only connection check is sufficient for setup.",
      "repositoryTitle": "Public agent repository",
      "repositoryIntro": "The public Backlane repository contains setup guides, agent skills and plugin configurations for the hosted MCP service.",
      "repositorySetupLabel": "Setup guides by AI client",
      "repositorySkillLabel": "Backlane skill for AI agents",
      "pricingTitle": "Beta and pricing",
      "contactLabel": "Setup questions",
      "permissionsTitle": "Access and control",
      "permissions": [
        "Only connect seller accounts you are authorised to access. Your assistant uses the active connections of your organisation.",
        "Enter credentials only in Backlane or the provider’s sign-in dialog. Never copy API keys or passwords into chat.",
        "Write access can be disabled for the organisation in Backlane settings. Write actions are logged.",
        "Disconnect marketplace accounts in Backlane and remove the Backlane connector in your AI client. For OTTO, also uninstall the app in Partner Connect to fully revoke access."
      ],
      "marketplaces": "Backlane supports OTTO Market, Kaufland and the Mirakl marketplaces available in the app, plus Mirakl Ads for Sponsored Products advertising. Amazon is not available yet. Available data and actions depend on your connection and permissions.",
      "examplesTitle": "Your first tasks",
      "examples": [
        {
          "title": "Check your connections",
          "prompt": "Which marketplaces have I connected to Backlane?",
          "result": "Your active connections and guidance if anything is missing."
        },
        {
          "title": "Try an OTTO demo stock check",
          "prompt": "Which items in the OTTO demo shop have fewer than 10 units in stock? Show SKU and stock in ascending order. Use only the active demo connection, label all results as fictional sample data and do not change any data.",
          "result": "A stock overview from the demo shop, labelled as fictional sample data. No real shop data is used. If no active demo connection is available, the assistant helps you select it first."
        },
        {
          "title": "Review open orders",
          "prompt": "Show my open orders on OTTO Market and which need attention next. Do not change any data.",
          "result": "An overview based on the available order and status data."
        },
        {
          "title": "Check product data",
          "prompt": "Check my most recently created products on Kaufland: which are online, and where does the API report errors? Do not change any data.",
          "result": "Available product statuses and errors, with missing data explicitly identified."
        }
      ]
    },
    "ui": {
      "language": "en",
      "hintTitle": "Connect your AI assistant",
      "intro": "Select Backlane in the Claude directory, or use the MCP server URL for other clients and manual setup. Your AI assistant sees your organisation’s active connections.",
      "url": "MCP server URL",
      "copy": "Copy",
      "copied": "Copied",
      "guide": "Set up your AI assistant",
      "fullGuide": "Full documentation",
      "docs": "Official instructions",
      "plugin": "Alternative: plugin with the Backlane skill",
      "connectionFields": "Connection details",
      "configuration": "Configuration"
    }
  }
};
