/**
 * ╔═══════════════════════════════════════════════════════════╗
 * ║        PORTFOLIO BTS SIO – OPTION SISR – 2e ANNÉE         ║
 * ║   Zones à modifier signalées par  // ✏️ MODIFIE ICI        ║
 * ╚═══════════════════════════════════════════════════════════╝
 *
 * LANCER : npx create-react-app mon-portfolio → remplace App.js → npm start
 *
 * PALETTE
 *   Fond      #13111f   Carte    #1e1b2e   Accent   #7c3aed
 *   Texte     #ede9f8   Muted    #7c7a9a   Vert     #4ade80
 */

import { useState, useEffect } from "react";

/* ═══════════════════════════════════════════════════════════
   PROFIL — ✏️ Remplis tes infos ici
═══════════════════════════════════════════════════════════ */
const PROFIL = {
  prenom:   "Lucas",
  nom:      "ARNOLD",
  titre:    "Étudiant BTS SIO – Option SISR",
  ecole:    "Lycée François Rabelais — Saint-Brieuc",
  annee:    "2e année · 2024-2026",
  email:    "lucas.arnold29@gmail.com",
  linkedin: "https://linkedin.com/in/tonprofil",
  github:   "https://github.com/lucasarnoldrabelais",
  rootme:   "https://www.root-me.org/DuplexG4ng",
  bio:      "Passionné par les réseaux, la cybersécurité et l'administration système. En formation BTS SIO option SISR, je développe des compétences solides en infrastructure IT et en sécurité des systèmes d'information.",
};

/* ═══════════════════════════════════════════════════════════
   COMPÉTENCES — ✏️ Modifie selon tes acquis
═══════════════════════════════════════════════════════════ */
const COMPETENCES = [
  { cat: "Réseaux",        items: ["Cisco IOS","ArubaOS","TP-Link","VLAN","Routage OSPF","NAT","DHCP / DNS","PXE"] },
  { cat: "Systèmes",       items: ["Windows Server 2016-2025","Debian / Ubuntu","Active Directory","GPO"] },
  { cat: "Sécurité",       items: ["Pare-feu pfSense","VPN OpenVPN","Wireshark","RGPD","IDOR","Phishing"] },
  { cat: "Virtualisation", items: ["VirtualBox","VMware","Proxmox","XenServer"] },
  { cat: "Supervision",    items: ["Zabbix","SIEM","Logs"] },
];

/* ═══════════════════════════════════════════════════════════
   PROJETS — ✏️ Décris tes projets
═══════════════════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════════
   PROJETS — ✏️ Modifie tes projets ici
═══════════════════════════════════════════════════════════ */
const PROJETS = [
  {
    // Projet le plus récent en premier
    titre:   "Infrastructure réseau d'entreprise — Comptall",
    annee:   "2025-2026",
    context: "Projet pédagogique BTS SIO",
    badge:   "Réseau & Sécurité",
    badgeColor: "#a78bfa",
    desc:    "Conception et déploiement d'une infrastructure réseau complète pour une entreprise fictive (Comptall). Le projet couvre l'ensemble des couches réseau : de l'architecture physique au routage dynamique, en passant par la sécurité périmétrique, la gestion centralisée des identités et la supervision.",
    details: [
      "Routage inter-VLAN et segmentation du réseau par service",
      "Serveur DHCP, DNS, Active Directory avec gestion des GPO",
      "Partage de fichiers sécurisé avec permissions NTFS et GPO",
      "Règles de Firewall (filtrage entrant/sortant, zones DMZ)",
      "Redondance et tolérance de panne ",
      "Serveur de supervision réseau (Zabbix)",
      "Routage dynamique OSPF multi-zones",
      "Serveur RADIUS pour authentification Wi-Fi 802.1X",
      "Déploiement et configuration de bornes Wi-Fi sécurisées",
    ],
    tech: ["Cisco Packet Tracer","Windows Server","Active Directory","GPO","OSPF","RADIUS","Zabbix","Firewall","Wi-Fi 802.1X","VLAN","DHCP/DNS"],
    lien: null, // ✏️ Mets un lien GitHub si tu as le dossier projet
  },
  {
    titre:   "BiblioDrive — Site web bibliothèque",
    annee:   "2024-2025",
    context: "Projet pédagogique BTS SIO",
    badge:   "Développement Web",
    badgeColor: "#34d399",
    desc:    "Développement d'un site web fonctionnel d'une bibliothèque fictive permettant la gestion du catalogue, des adhérents et des emprunts. Le projet a été réalisé en PHP avec une base de données MySQL, en suivant une architecture MVC.",
    details: [
      "Conception et modélisation d'une base de données relationnelle en SQL (MySQL)",
      "Développement back-end en PHP : gestion des sessions, formulaires, CRUD complet",
      "Interface de gestion du catalogue (ajout, modification, suppression de livres)",
      "Système d'adhérents avec connexion sécurisée (hachage des mots de passe)",
      "Gestion des emprunts et retours avec suivi des dates",
      "Interface responsive HTML/CSS",
    ],
    tech: ["PHP","MySQL","SQL","HTML/CSS"],
    lien: null, // ✏️ Lien GitHub si disponible
  },
  {
    titre:   "Déploiement automatisé de postes via PXE",
    annee:   "2023-2024",
    context: "Projet personnel",
    badge:   "Systèmes",
    badgeColor: "#fb923c",
    desc:    "Mise en place d'un serveur de déploiement automatisé via PXE + WDS permettant d'installer Windows 10/11 sur une dizaine de postes sans intervention manuelle, à partir d'une image Sysprep personnalisée.",
    details: [
      "Configuration d'un serveur PXE sur Windows Server 2016 (DHCP)",
      "Préparation d'une image Windows avec Sysprep (capture + personnalisation)",
      "Déploiement WDS : installation silencieuse et automatisée",
      "Gain de temps : installation d'un poste en moins de 15 minutes",
    ],
    tech: ["PXE","WDS","Sysprep","Windows 10/11","DHCP"],
    lien: null,
  },
  // ✏️ Ajoute un projet ici :
  // {
  //   titre:   "Nom du projet",
  //   annee:   "2026",
  //   context: "Projet perso / BTS",
  //   badge:   "Catégorie",
  //   badgeColor: "#7c3aed",
  //   desc:    "Description...",
  //   details: ["Détail 1", "Détail 2"],
  //   tech:    ["Tech1", "Tech2"],
  //   lien:    null,
  // },
];

/* ═══════════════════════════════════════════════════════════
   STAGES — 4 stages à la DMSI de Saint-Brieuc Armor Agglomération
   Classés du plus ancien au plus récent
═══════════════════════════════════════════════════════════ */
const STAGES = [

  /* ────────────────────────────────────────────────────────
     STAGE 0 · 2022 — Greta des Côtes d'Armor
  ──────────────────────────────────────────────────────── */
  {
    numero: 1,
    titre:      "Administrateur Système et Réseau",
    entreprise: "GRETA des Côtes d'Armor",
    service:    "Service Informatique",
    ville:      "Côtes d'Armor (22)",
    periode:    "2022 · 2 semaines de découverte",
    desc: "Première immersion professionnelle dans un environnement informatique réel, ce stage d'observation m'a permis de prendre contact avec les métiers de l'administration système et réseau. Dans un contexte d'apprentissage, j'ai participé aux activités quotidiennes du service informatique : préparation et déploiement de postes de travail, et opérations de maintenance courante.",
    missions: [
      "Installation et configuration de postes de travail (Windows) : partitionnement, installation de l'OS, paramétrage réseau et logiciels",
      "Opérations de maintenance préventive et corrective sur le parc informatique",
      "Découverte des processus de gestion d'un parc informatique en milieu éducatif",
      "Participation aux interventions de support utilisateurs",
    ],
    competences: [
      "Installation de systèmes d'exploitation Windows sur poste de travail",
      "Maintenance matérielle et logicielle de base",
      "Découverte de l'environnement professionnel informatique",
      "Sens de la rigueur et organisation en milieu professionnel",
    ],
    interventions: [
      {
        titre: "Déploiement de postes — première expérience terrain",
        detail: "Participation à l'installation de postes de travail du début à la fin : branchement physique, installation de l'OS, configuration réseau et installation des logiciels métier. Ce premier contact avec la réalité du terrain a posé les bases de ma future spécialisation réseau.",
      },
    ],
    tech: ["Windows","Maintenance matérielle","Support utilisateurs"],
  },

  /* ────────────────────────────────────────────────────────
     STAGE 0 · 2023 — Cogep
  ──────────────────────────────────────────────────────── */
  {
    numero: 2,
    titre:      "Technicien Administration Réseau et Téléphonie",
    entreprise: "Cogep",
    service:    "Service Réseau et Téléphonie",
    ville:      "Bretagne",
    periode:    "2023 · 4 semaines de découverte",
    desc: "Ce stage a constitué ma première découverte concrète des infrastructures réseau et de la téléphonie d'entreprise. En environnement professionnel, j'ai pu explorer des technologies que je n'avais encore jamais manipulées : la solution de téléphonie IP 3CX, la mise en place d'un cluster SBC (Session Border Controller) à base de Raspberry Pi, et des interventions matérielles sur des équipements portables. Un stage de découverte riche qui a orienté ma formation vers les réseaux et la téléphonie IP.",
    missions: [
      "Découverte et prise en main de la solution de téléphonie IP 3CX : architecture, interface d'administration, concepts de base (extensions, trunk SIP)",
      "Participation à la création d'un cluster SBC (Session Border Controller) à base de Raspberry Pi : câblage, configuration initiale, compréhension du rôle du SBC dans l'architecture téléphonie",
      "Interventions matérielles : remplacement de disques durs sur des PC portables (démontage, remplacement, remontage)",
      "Découverte des bonnes pratiques de gestion d'un parc téléphonie et réseau en entreprise",
    ],
    competences: [
      "Découverte de la téléphonie IP avec 3CX : concepts SIP, trunk, extensions",
      "Initiation aux SBC (Session Border Controller) et à leur rôle dans la sécurisation des flux VoIP",
      "Utilisation de Raspberry Pi dans un contexte réseau professionnel",
      "Interventions matérielles : remplacement de disques durs sur PC portables",
    ],
    interventions: [
      {
        titre: "Cluster SBC sur Raspberry Pi — découverte d'une architecture VoIP",
        detail: "Participation à la mise en place d'un cluster SBC (Session Border Controller) en utilisant des Raspberry Pi comme plateforme matérielle. Le SBC joue le rôle de point de contrôle entre le réseau interne et les trunks SIP externes, assurant la sécurité et la gestion des flux téléphoniques. Une introduction concrète aux architectures de téléphonie IP d'entreprise.",
      },
    ],
    tech: ["3CX","Téléphonie IP","SIP","Raspberry Pi","SBC","Maintenance matérielle"],
  },

  /* ────────────────────────────────────────────────────────
     STAGE 3 · 22 mai – 24 juin 2023 — DMSI
  ──────────────────────────────────────────────────────── */
  {
    numero: 3,
    titre:      "Technicien Réseau Infrastructure",
    entreprise: "Saint-Brieuc Armor Agglomération",
    service:    "DMSI – Direction des Moyens et des Systèmes d'Information",
    ville:      "Saint-Brieuc (22)",
    periode:    "22 mai 2023 – 24 juin 2023 · 5 semaines",
    desc: "Premier contact avec le monde professionnel, ce stage d'observation active à la DMSI m'a plongé dans la réalité d'un réseau territorial de grande envergure. La mission principale a consisté en un audit exhaustif des prises Ethernet de la Mairie de Saint-Brieuc (128 prises sur 4 étages et le sous-sol), du repérage terrain à la mise à jour complète des switches via CLI. J'ai également participé à des interventions variées sur le terrain : déploiement de bornes Wi-Fi, migration de switches, raccordement de liaisons fibre et installation de routeurs. Ce stage m'a permis d'acquérir les fondamentaux du travail en réseau d'entreprise : rigueur de documentation, utilisation des outils de diagnostic CLI et logique de nomenclature.",
    missions: [
      "Audit complet et étiquetage de 128 prises réseau de la Mairie de Saint-Brieuc : repérage physique sur plan, création de tableaux de récolement (Google Sheets), identification par adresse MAC des prises sans poste visible",
      "Renommage systématique des interfaces des switches Aruba 2930F via PuTTY (liaison console) en suivant la nomenclature structurée définie par la DMSI (ex. : E2/1.A01 = Étage 2, Baie 1, Platine A, Prise 01)",
      "Résolution des doublons de nommage à l'aide d'un testeur de câble avec remote ID pour identifier physiquement chaque prise sur le panneau de brassage",
      "Étiquetage des baies et panneau de brassage de la Mairie, de la Police Municipale et de plusieurs sites de l'agglomération",
      "Installation de bornes Wi-Fi sur plusieurs sites : espace Victor Hugo de Ploufragan, centre de tri, centre technique de l'eau",
      "Participation à la mise en place de liaisons fibre avec le prestataire Constructel (agglomération, CIAS de Trégeux)",
      "Remplacement et migration de switches : station d'épuration, installation d'un switch avec liaison fibre vers Aquavalle",
      "Déballage, tri et affectation des routeurs pour migration fibre opérateur (association numéros de série / convertisseurs optiques / sites de l'agglo)",
      "Participation à la migration SD-WAN du CIAS de Trégeux : transfert de configuration, raccordement de la liaison",
      "Exploration et test de la fonctionnalité de stack sur deux switches Aruba (résultat : configuration VLAN non mixée entre les deux équipements)",
    ],
    competences: [
      "Utilisation du CLI Aruba (PuTTY, liaison console) : connexion, navigation, commandes de base (conf t, int, name, show mac-address)",
      "Méthodologie d'audit réseau : repérage physique, tableau de récolement, identification MAC, résolution de doublons par testeur",
      "Nomenclature des infrastructures réseau (baies, platines, prises) et mise à jour documentaire",
      "Installation et raccordement de bornes Wi-Fi sur sites distants",
      "Participation à des interventions fibre : raccordement, test laser, migration de liaisons",
      "Migration de switches : reprise de configuration, reconnexion physique du brassage",
      "Premières notions de VLANs, de SD-WAN et de gestion documentaire réseau",
    ],
    interventions: [
      {
        titre: "Audit Mairie de Saint-Brieuc — identification des prises inconnues par adresse MAC",
        detail: "Sur 128 prises inventoriées, un nombre important ne figurait pas dans la documentation existante ou était inaccessible physiquement. Méthode employée : utilisation de la commande show mac-address ethernet [port] pour récupérer l'adresse MAC du poste branché sur le port correspondant, puis remontée jusqu'à l'emplacement physique du poste pour identifier et étiqueter la prise.",
      },
      {
        titre: "Police Municipale — résolution de doublons de nommage par testeur de câble",
        detail: "Plusieurs prises portaient des noms identiques sur les baies de la Police Municipale. Pour les distinguer, un remote ID (testeur de câble numéroté) a été branché sur chaque prise suspecte. En se rendant à la baie de brassage, la lecture du numéro affiché sur le testeur principal a permis d'identifier sans ambiguïté quelle prise physique correspondait à quel port du panneau.",
      },
      {
        titre: "Liaison fibre Station d'épuration → Aquavalle — résolution incompatibilité mini-GBIC",
        detail: "Première tentative de raccordement infructueuse : les mini-GBIC présents sur les deux switches aux extrémités de la liaison n'étaient pas du même type (monomode / multimode). Après identification du problème et remplacement des modules par des modèles compatibles, la liaison fibre a été établie avec succès lors d'une seconde intervention.",
      },
      {
        titre: "Migration SD-WAN au CIAS de Trégeux",
        detail: "Participation à la migration complète du site CIAS de Trégeux depuis une architecture MPLS vers une architecture SD-WAN : transfert des configurations réseau, raccordement de la nouvelle liaison, vérification de la connectivité post-migration.",
      },
    ],
    tech: ["Aruba 2930F","PuTTY","CLI Aruba","VLAN","Fibre optique","Mini-GBIC","SD-WAN","Wi-Fi","Testeur câble","Google Sheets"],
    // ── Média intégré : tableau Google Sheets de récolement des prises ──
    media: {
      type: "sheets",
      label: "Tableau de récolement des prises réseau",
      description: "Google Sheets créé durant le stage pour répertorier, étiqueter et suivre l'état des 128 prises réseau de la Mairie de Saint-Brieuc. Chaque prise est coloriée automatiquement selon son statut (trouvée / non trouvée / doublon).",
      url: "https://docs.google.com/spreadsheets/d/1-nKlkewHrQSC-3CLnMcrx-DyhH-yN5_Kdl0GFOIsxao/edit?usp=sharing",
      embedUrl: "https://docs.google.com/spreadsheets/d/1-nKlkewHrQSC-3CLnMcrx-DyhH-yN5_Kdl0GFOIsxao/preview",
    },
  },

  /* ────────────────────────────────────────────────────────
     STAGE 2 · 27 novembre 2023 – 3 février 2024
  ──────────────────────────────────────────────────────── */
  {
    numero: 4,
    titre:      "Technicien Réseau Infrastructure",
    entreprise: "Saint-Brieuc Armor Agglomération",
    service:    "DMSI – Direction des Moyens et des Systèmes d'Information",
    ville:      "Saint-Brieuc (22)",
    periode:    "27 novembre 2023 – 3 février 2024 · 10 semaines",
    desc: "Ce second stage, plus long, m'a permis d'approfondir significativement mes compétences réseau en participant à des projets d'envergure portés par la DMSI. Le projet central a été la migration progressive du réseau territorial de l'agglomération depuis une architecture MPLS vers le SD-WAN, impliquant la configuration de firewalls, la gestion des règles NAT/PAT et le déploiement terrain sur de nombreux sites. En parallèle, j'ai piloté l'installation de 13 bornes Wi-Fi Aruba 505 au CIA sur trois bâtiments et réalisé une étude de couverture radio. J'ai également conduit un chantier de dépollution VLAN sur plus de 40 switches du réseau de la Mairie de Saint-Brieuc et de l'agglomération, et participé à la mise à jour du schéma réseau global.",
    missions: [
      "Participation à la migration MPLS → SD-WAN de plusieurs sites de l'agglomération : piscine Ophéa, pôle nautique, déchèteries (Ploufragan, Quintin, Yffiniac), pôle enfance Quintin",
      "Configuration d'un switch 48 ports en remplacement d'un 24 ports saturé : adaptation complète de la configuration existante",
      "Mise à jour de firmware et reset complet de switches",
      "Constitution du dossier des IP WAN des sites de l'agglomération et référencement des liens SAV Bouygues pour faciliter les échanges avec l'opérateur",
      "Création des règles NAT/PAT pour l'accès à distance des GTC (Gestion Technique Centralisée) sur plusieurs sites",
      "Dépollution VLAN sur l'ensemble des switches du réseau Mairie Saint-Brieuc (~40 switches), de l'agglomération et de Ploufragan",
      "Mise à jour et refonte du schéma réseau global (switches, serveurs, firewalls)",
      "Remplissage et mise à jour du tableau de listing des switches (adresses MAC, numéros de série)",
      "Déploiement et installation de 13 bornes Wi-Fi Aruba 505 au CIA sur 3 bâtiments : configuration (IP statique, renommage, ajout au contrôleur), brassage, installation en faux plafond",
      "Étude de couverture Wi-Fi à la DAE : délimitation des zones de diffusion, identification des emplacements optimaux, prise de photos pour le service bâtiment",
      "Configuration de 2 bornes Wi-Fi TP-Link AC1750 pour la Mairie et 1 borne pour Ploufragan",
      "Remplacement de boxes Orange par des boxes Bouygues sur plusieurs sites (cuisine centrale, Comptoir du Réemploi) avec mise en place de solutions alternatives (téléphonie mobile)",
      "Dépannage réseau terrain : bibliothèque (switch défaillant), Chat Perché (alimentation cramée), Aquabaie (migration postes et imprimante)",
      "Gestion des incidents VLAN : correction d'un conflit VLAN Mac / VLAN poste à la mairie de Ploufragan, rétablissement du VLAN Wi-Fi supprimé accidentellement lors de la dépollution",
    ],
    competences: [
      "Migration MPLS → SD-WAN : compréhension du protocole, déploiement terrain, coordination avec les équipes sur site",
      "Configuration et gestion de règles firewall (NAT/PAT, accès à distance GTC)",
      "Dépollution VLAN à grande échelle (~40 switches) avec mise à jour documentaire",
      "Déploiement de bornes Wi-Fi en environnement professionnel : configuration, brassage, installation en faux plafond, vérification",
      "Étude de couverture radio : délimitation des zones, documentation photographique pour travaux",
      "Diagnostic réseau terrain : identification de pannes matérielles (switch, alimentation), résolution d'incidents VLAN",
      "Gestion de la documentation réseau : schéma global, listing switches, dossiers IP WAN",
      "Travail en autonomie sur des interventions multi-sites et gestion des priorités",
    ],
    interventions: [
      {
        titre: "Installation 13 bornes Wi-Fi Aruba 505 au CIA — méthode d'optimisation des ports switch",
        detail: "Dans plusieurs baies du CIA, tous les ports des switches étaient déjà utilisés. Pour libérer de l'espace, la commande show interface a été utilisée pour identifier les ports dont le compteur de trames était à 0 (aucun trafic depuis le dernier redémarrage). Ces ports ont été réattribués aux bornes Wi-Fi. 13 bornes ont ainsi été installées sur 3 bâtiments en faux plafond, en suivant un processus rigoureux : repérage plan → configuration port switch → brassage panneau → branchement prise → vérification allumage.",
      },
      {
        titre: "Incident critique — suppression accidentelle du VLAN Wi-Fi lors de la dépollution CIA",
        detail: "Suite à une instruction de suppression du VLAN Wi-Fi dans le cadre de la dépollution, le réseau sans fil du CIA est tombé. Après constat et analyse, il s'est avéré que la suppression avait été demandée par erreur. L'intervention a consisté à propager à nouveau le VLAN sur l'intégralité du cheminement réseau jusqu'aux switches concernés, port par port.",
      },
      {
        titre: "Étude de couverture Wi-Fi à la DAE — préparation des travaux d'infrastructure",
        detail: "Réalisation d'une étude de couverture radio en deux phases : première visite avec une borne de test pour délimiter les zones de diffusion par périmètre de réception ; seconde visite pour photographier et noter précisément les emplacements retenus pour les futures bornes. Le rapport a permis au service bâtiment de lancer une demande de travaux pour l'installation des prises Ethernet nécessaires.",
      },
      {
        titre: "Air des gens du voyage — déploiement Wi-Fi avec DHCP et règles NAT Bouygues",
        detail: "Remplacement des bornes Wi-Fi sur les sites de Ploufragan et Plédran. Configuration des boxes Bouygues : activation du Wi-Fi, paramétrage du DHCP avec plage d'exclusion d'adresses, création des règles NAT pour les équipements du site.",
      },
    ],
    tech: ["SD-WAN","MPLS","Firewall","NAT/PAT","VLAN","Aruba 505","TP-Link AC1750","CLI Switch","Schéma réseau","Wi-Fi","Bouygues","GTC"],
  },

  /* ────────────────────────────────────────────────────────
     STAGE 3 · 2 juin – 4 juillet 2025
  ──────────────────────────────────────────────────────── */
  {
    numero: 5,
    titre:      "Technicien Réseau Infrastructure",
    entreprise: "Saint-Brieuc Armor Agglomération",
    service:    "DMSI – Direction des Moyens et des Systèmes d'Information",
    ville:      "Saint-Brieuc (22)",
    periode:    "2 juin 2025 – 4 juillet 2025 · 5 semaines",
    desc: "Ce troisième stage à la DMSI a marqué une montée en compétences notable, avec des responsabilités plus larges sur des projets touchant l'ensemble du parc de l'agglomération. J'ai participé à la migration de switches Cisco 2960 vers des équipements Aruba 2930F (réécriture complète des configurations dans un langage CLI différent), effectué la sauvegarde de la configuration des 150 switches du territoire après une campagne de dépollution VLAN, et conduit un important chantier de remplacement de matériel actif. Ce stage m'a également confronté à des situations de diagnostic complexes : résolution d'une boucle réseau lors du déploiement d'un VLAN pour un panneau photovoltaïque, et gestion d'un incident sur les systèmes de contrôle d'accès du CIA.",
    missions: [
      "Nettoyage et ré-étiquetage complet des baies de brassage de Ploufragan : suppression des câbles obsolètes sur 3 switches 48 ports, étiquetage normalisé",
      "Migration de configuration : réécriture des configurations de switches Cisco 2960 vers Aruba 2930F (syntaxe CLI différente) — attribution VLANs, descriptions d'interfaces",
      "Déploiement des configurations sur 3 switches Aruba 2930F et validation avec le responsable réseau",
      "Sauvegarde centralisée des configurations de l'ensemble du parc switches (~150 équipements) des réseaux Ploufragan, Saint-Brieuc Agglomération et Mairie de Saint-Brieuc",
      "Configuration et installation de 2 bornes Wi-Fi TP-Link via contrôleur Omada (IP, VLAN management, adoption) à la garderie de Ploufragan",
      "Configuration de 2 routeurs LTE TP-Link en mode secours pour l'astreinte DMSI",
      "Déploiement d'un VLAN technique pour un panneau photovoltaïque : création de règles firewall, propagation sur tous les switches jusqu'au cœur de réseau, résolution d'une boucle réseau",
      "Dépollution méthodique des anciens VLANs : scan des sous-réseaux, analyse des adresses MAC, vérification des interfaces et des compteurs de trames, suppression progressive (distribution avant cœur)",
      "Remplacement de switches en autonomie ou en binôme : CTM, médiathèque de Ploufragan (autonomie complète), La Vallée, cuisine de Ploufragan, centre Le Pollen",
      "Déploiement d'un VLAN technique pour une centrale d'alarme (synoptique, tag/untag des ports, validation par ping de la passerelle)",
      "Correction du VLAN management (untagged → tagged) sur cimetière, La Vallée et médiathèque pour remontée sur le serveur de supervision",
      "Audit complet des prises Ethernet des bâtiments administratif et public André Malraux : repérage, ré-étiquetage, renommage sur le switch (journée complète par bâtiment)",
    ],
    competences: [
      "Migration de configuration entre constructeurs (Cisco IOS → Aruba OS) : réécriture complète des fichiers de configuration",
      "Déploiement et dépollution de VLANs sur un réseau multi-sites à grande échelle (~150 switches)",
      "Gestion du contrôleur Wi-Fi TP-Link Omada : adoption de bornes, attribution de SSIDs et VLANs",
      "Diagnostic réseau avancé : identification et résolution d'une boucle réseau, correction de VLAN management",
      "Remplacement physique de switches avec reprise de configuration complète",
      "Audit et documentation exhaustive des infrastructures Ethernet",
      "Découverte du firewall Fortinet, SD-WAN et routage OSPF",
      "Autonomie terrain confirmée sur des interventions multi-sites sensibles",
    ],
    interventions: [
      {
        titre: "Résolution incident badges CIA — dépollution VLAN critique",
        detail: "Suite à la dépollution d'un ancien VLAN utilisé par le système de contrôle d'accès du CIA, 3 équipements de badges se sont retrouvés hors service. Après remise en VLAN et reset des équipements, le prestataire spécialisé a été contacté pour reconfigurer les adresses IP et rétablir le fonctionnement du système.",
      },
      {
        titre: "Déploiement VLAN photovoltaïque — identification et résolution d'une boucle réseau",
        detail: "Lors du déploiement d'un VLAN technique pour un panneau photovoltaïque, le ping vers la passerelle restait sans réponse malgré un déploiement apparent complet. Diagnostic : le réseau de l'agglomération comportait un chemin redondant sur lequel le VLAN n'avait pas été propagé. Résolution par déploiement sur les deux chemins du réseau.",
      },
      {
        titre: "Remplacement switch en autonomie complète — médiathèque de Ploufragan",
        detail: "Reconfiguration complète du nouveau switch (nommage, VLANs, interfaces), remplacement physique, reconnexion du panneau de brassage puis correction du VLAN management (untagged → tagged) pour assurer la remontée sur le serveur de supervision. Intervention réalisée entièrement en autonomie.",
      },
      {
        titre: "Diagnostic DNS au CIAS de Binic — panne routeur Wi-Fi",
        detail: "Routeur Wi-Fi accessible en IP mais inaccessible par nom de domaine. Diagnostic : problème DNS. Résolution par suppression et réajout du nom de domaine dans la configuration du routeur, après plusieurs tentatives avant stabilisation complète.",
      },
    ],
    tech: ["Aruba 2930F","Cisco 2960","TP-Link Omada","VLAN","Firewall Fortinet","Routeur LTE 4G","DNS","DHCP","SSH","SD-WAN","OSPF (découverte)"],
  },

  /* ────────────────────────────────────────────────────────
     STAGE 4 · 12 janvier – 20 février 2026
  ──────────────────────────────────────────────────────── */
  {
    numero: 6,
    titre:      "Technicien Réseau Infrastructure",
    entreprise: "Saint-Brieuc Armor Agglomération",
    service:    "DMSI – Direction des Moyens et des Systèmes d'Information",
    ville:      "Saint-Brieuc (22)",
    periode:    "12 janvier 2026 – 20 février 2026 · 6 semaines",
    desc: "Ce quatrième et dernier stage à la DMSI a représenté l'aboutissement de mon parcours de formation sur le terrain. Avec un niveau d'autonomie maximal, j'ai piloté des projets complexes en totale responsabilité : déploiement du DHCP Snooping sur l'intégralité des trois réseaux de l'agglomération, conduite du projet de remplacement de 40 bornes Wi-Fi au CIA (migration Aruba → TP-Link Omada), réalisation d'une étude de couverture radio, et gestion des incidents avec coordination des parties prenantes. Ce stage a confirmé ma capacité à intervenir en autonomie sur des environnements réseau critiques et multi-sites.",
    missions: [
      "Remplacement de la borne Wi-Fi de l'EHPAD Prévallon (NETGEAR → TP-Link) : configuration VLAN untagged 61 puis tagged, adoption sur contrôleur Omada, affectation au groupe EHPAD",
      "Débogage firewall : identification et autorisation des flux DHCP bloqués lors du remplacement de l'AP",
      "Intervention en autonomie à l'École des Beaux-Arts : brassage de câble, vérification prise murale (testeur), attribution VLAN, étiquetage physique",
      "Nettoyage des ports inutilisés sur les switches des écoles : audit par compteurs de trames, désactivation, suppression PoE, affectation VLAN de quarantaine",
      "Intervention autonome au Cimetière Saint-Michel : configuration routeur TP-Link (filtrage MAC liste blanche), rattachement au cloud de l'agglomération via DNS dynamique TP-Link",
      "Déploiement du DHCP Snooping sur l'ensemble des switches des 3 réseaux (agglomération, Ploufragan, Saint-Brieuc) : configuration des ports uplink en trusted pour firewalls et routeurs IciWifi, vérification et mise à jour du schéma réseau",
      "Étude de couverture Wi-Fi à la STEP du Légué : tests de portée avec galet 4G, identification des emplacements optimaux, identification des besoins en câblage",
      "Pilotage du projet de remplacement de 40 bornes Wi-Fi au CIA (Aruba 305/505 → TP-Link Omada) : repérage sur plan (3 bornes non référencées retrouvées sur le terrain), préparation unitaire (SSH, IP, VLAN management, adoption Omada), déploiement bâtiments A et C",
      "Diagnostic et résolution post-déménagement au CIAS : conflit VLAN impression / VLAN poste corrigé sur le panneau de brassage",
      "Brassages de prises réseau sur de multiples sites : crèche du Carrousel, garage Douvenant, DAE, mairie de Ploufragan, CMS, Musée Expo (refonte complète du brassage)",
      "Installation d'un routeur 4G à Saint-Brendan suite à une coupure de connectivité",
      "Création d'une cartographie MyMaps des sites de l'agglomération dont les numéros de PTO ne sont pas renseignés dans les fichiers techniques",
      "Configuration SNMP v3 sur un switch DELL 1524",
      "Gestion de tickets : changement de VLAN technique, doublette réseau école Berthelot, incidents de supervision",
    ],
    competences: [
      "Déploiement du DHCP Snooping sur un réseau multi-sites (3 périmètres) avec gestion des cas particuliers (routeurs IciWifi à double trusted)",
      "Pilotage de projet Wi-Fi de bout en bout : 40 bornes, de la planification à la mise en service via Omada",
      "Interventions terrain en totale autonomie sur des environnements réseau critiques",
      "Configuration avancée de routeurs TP-Link : filtrage MAC, cloud agglomération, DNS dynamique",
      "Étude de couverture radio : méthodologie, tests terrain, reporting pour le service bâtiment",
      "Configuration SNMP v3 sur switches DELL pour intégration à la supervision",
      "Diagnostic et résolution d'incidents firewall (flux DHCP bloqués, règles de filtrage)",
      "Production documentaire : schémas réseau, MyMaps GPS, procédures techniques",
    ],
    interventions: [
      {
        titre: "EHPAD Prévallon — remplacement AP et débogage règle firewall",
        detail: "Après remplacement de la borne Wi-Fi et adoption sur le contrôleur Omada, aucun bail DHCP n'était distribué aux clients Wi-Fi. Diagnostic : une règle du firewall bloquait les flux DHCP vers le nouveau VLAN. Autorisation des flux → résolution immédiate. La borne a été intégrée dans le groupe EHPAD pour diffuser le réseau Wi-Fi dédié.",
      },
      {
        titre: "Déploiement DHCP Snooping — 3 réseaux, gestion des cas limites IciWifi",
        detail: "Le déploiement sur les 3 réseaux a nécessité une attention particulière pour les routeurs IciWifi qui diffusent leur propre DHCP : ces ports ont été configurés en trusted malgré le moindre niveau de sécurité, car la topologie garantit qu'une intrusion sur ces ports coupe la continuité réseau en aval. Vérification switch par switch avec Benjamin et mise à jour complète du schéma réseau.",
      },
      {
        titre: "Projet CIA — migration 40 bornes Wi-Fi Aruba → TP-Link Omada",
        detail: "Les plans de 2021 ne référençaient que 6 bornes pour le bâtiment A alors qu'il en comptait 9. Vérification terrain, puis préparation unitaire de chaque borne (SSH, Web Service, IP contrôleur Omada, identifiants, IP fixe, VLAN management). Adoption sur le contrôleur, attribution du SSID, déploiement physique et vérification du port switch. Bâtiments A et C traités en deux phases.",
      },
      {
        titre: "Cimetière Saint-Michel — configuration routeur et intégration cloud agglomération",
        detail: "Intervention en autonomie : activation du filtrage MAC sur le routeur TP-Link (liste blanche pour le poste du responsable), puis intégration au cloud de l'agglomération via DNS dynamique TP-Link DDNS. Résolution d'un conflit de nom de domaine existant avant ajout du nouveau FQDN.",
      },
    ],
    tech: ["TP-Link Omada","DHCP Snooping","VLAN","Firewall","Routeur 4G","SNMP v3","Switch DELL","Wi-Fi 802.11","DNS dynamique","MyMaps","Brassage réseau"],
    // ── Média intégré : carte MyMaps des sites PTO non renseignés ──
    media: {
      type: "maps",
      label: "Cartographie MyMaps — sites PTO non renseignés",
      description: "Carte Google Maps personnalisée réalisée durant le stage pour localiser les sites de l'agglomération dont les numéros d'identification des PTO (Points de Terminaison Optique) ne sont pas renseignés dans les fichiers techniques de la DMSI. Chaque point GPS correspond à un site à mettre à jour.",
      embedUrl: "https://www.google.com/maps/d/embed?mid=1ojXuFTRUu1t3Zz8YGBBG4QphbgN7wMQ&ehbc=2E312F",
    },
  },
];

/* ═══════════════════════════════════════════════════════════
   OUTILS DE VEILLE — ✏️ Tes vrais outils de surveillance
═══════════════════════════════════════════════════════════ */
const OUTILS_VEILLE = [
  // ✏️ Chaque outil a un champ "url" → le nom devient un lien cliquable
  { icon:"🔔", nom:"Google Alerts",          url:"https://www.google.fr/alerts",                        usage:'Alertes automatiques sur : "fuite données France", "cyberattaque RGPD", "CNIL violation"' },
  { icon:"🛡️", nom:"FrenchBreaches.com",      url:"https://frenchbreaches.com",                          usage:"Référence n°1 FR : suivi en temps réel de tous les piratages et fuites de données françaises" },
  { icon:"📡", nom:"CERT-FR / ANSSI",         url:"https://www.cert.ssi.gouv.fr",                        usage:"Bulletins d'alerte hebdomadaires sur les vulnérabilités et incidents actifs publiés par l'État" },
  { icon:"🏛️", nom:"CNIL",                    url:"https://www.cnil.fr",                                 usage:"Autorité de contrôle RGPD : décisions, sanctions, guides pratiques pour les victimes de fuites" },
  { icon:"🛡️", nom:"Cybermalveillance.gouv.fr",url:"https://www.cybermalveillance.gouv.fr",              usage:"Plateforme nationale d'assistance aux victimes et bilans officiels des violations de données" },
  { icon:"📰", nom:"Feedly (RSS)",            url:"https://feedly.com",                                  usage:"Agrégation de flux : LeMagIT, 01net, Numerama, Zataz.com, Korben.info, Bleeping Computer" },
  { icon:"🐦", nom:"LinkedIn / X (Twitter)", url:"https://twitter.com",                                 usage:"Suivi experts cybersécurité : SaxX (@saxX_), comptes officiels CNIL, ANSSI, Cybermalveillance" },
  { icon:"🔍", nom:"Have I Been Pwned",       url:"https://haveibeenpwned.com",                          usage:"Vérifie si ton adresse e-mail figure dans une fuite de données connue à l'échelle mondiale" },
  { icon:"📊", nom:"Zataz.com",               url:"https://www.zataz.com",                               usage:"Veille spécialisée francophone sur les fuites, le darkweb et les groupes cybercriminels actifs" },
  // ✏️ Ajoute tes autres outils ici :
  // { icon:"📋", nom:"Notion", url:"https://notion.so", usage:"Archivage de mes fiches de veille hebdomadaires" },
];

/* ═══════════════════════════════════════════════════════════
   CONFIG VISUELLE — couleurs par gravité et secteur
═══════════════════════════════════════════════════════════ */
const G = {
  critique: { dot:"#ef4444", badge:"🔴 Critique", bg:"rgba(239,68,68,0.12)",  txt:"#f87171", bord:"rgba(239,68,68,0.32)"  },
  élevée:   { dot:"#fb923c", badge:"🟠 Élevée",   bg:"rgba(251,146,60,0.12)", txt:"#fb923c", bord:"rgba(251,146,60,0.32)" },
  modérée:  { dot:"#facc15", badge:"🟡 Modérée",  bg:"rgba(250,204,21,0.10)", txt:"#facc15", bord:"rgba(250,204,21,0.26)"},
};

const SECTEURS_COLOR = {
  "Santé":            { bg:"rgba(168,85,247,0.12)",  txt:"#c084fc", bord:"rgba(168,85,247,0.28)"  },
  "Service public":   { bg:"rgba(20,184,166,0.12)",  txt:"#2dd4bf", bord:"rgba(20,184,166,0.28)"  },
  "Télécom":          { bg:"rgba(34,197,94,0.11)",   txt:"#4ade80", bord:"rgba(34,197,94,0.26)"   },
  "Commerce":         { bg:"rgba(251,146,60,0.12)",  txt:"#fb923c", bord:"rgba(251,146,60,0.28)"  },
  "Finance":          { bg:"rgba(250,204,21,0.11)",  txt:"#facc15", bord:"rgba(250,204,21,0.26)"  },
  "Éducation":        { bg:"rgba(56,189,248,0.11)",  txt:"#38bdf8", bord:"rgba(56,189,248,0.26)"  },
  "Luxe & Culture":   { bg:"rgba(236,72,153,0.11)",  txt:"#f472b6", bord:"rgba(236,72,153,0.26)"  },
  "Sport & Loisirs":  { bg:"rgba(99,102,241,0.12)",  txt:"#818cf8", bord:"rgba(99,102,241,0.28)"  },
  "Transport":        { bg:"rgba(6,182,212,0.12)",   txt:"#22d3ee", bord:"rgba(6,182,212,0.26)"   },
  "Sécurité/État":    { bg:"rgba(239,68,68,0.10)",   txt:"#f87171", bord:"rgba(239,68,68,0.26)"   },
  // ✏️ Nouveau secteur ajouté — vague tourisme mai 2026
  "Tourisme":         { bg:"rgba(245,158,11,0.12)",  txt:"#fbbf24", bord:"rgba(245,158,11,0.28)"  },
};

/* ═══════════════════════════════════════════════════════════
   TIMELINE — 30 INCIDENTS RÉELS 2024-2026
   Source : FrenchBreaches.com · CNIL · ANSSI · Cybermalveillance.gouv.fr
   ✏️ Ajoute un événement en copiant un bloc à la fin
═══════════════════════════════════════════════════════════ */
const FUITES = [
  /* ╔══════════════════════════════ 2024 ══════════════════════════════╗ */

  {
    id: 1, annee:"2024", date:"Février 2024",
    org:"Viamedis & Almerys", secteur:"Santé", gravite:"critique",
    victimes:"33 millions d'assurés",
    donnees:["N° Sécurité sociale","Nom / Prénom","Date de naissance","Nom de la mutuelle","Garanties couvertes"],
    vecteur:"Phishing ciblé sur des comptes professionnels de santé",
    desc:"Deux opérateurs de tiers payant (ils gèrent les remboursements santé de quasiment toute la France) sont compromis à quelques jours d'intervalle via des identifiants de professionnels de santé volés par phishing. Viamedis tombe le 1er février, Almerys peu après.",
    impact:"Plus grande fuite de données de santé de l'histoire française. La CNIL ouvre une enquête immédiate. Les victimes sont exposées au phishing en usurpation de la Sécurité sociale ou de leur mutuelle. Lettre-plainte mise à disposition par le ministère de la Justice.",
    sources:[
      { l:"CNIL – Communiqué officiel", u:"https://www.cnil.fr/fr/violation-de-donnees-viamedis-et-almerys" },
      { l:"Cybermalveillance.gouv.fr – Bilan 2024", u:"https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/2024-violations-donnees-personnelles" },
      { l:"FrenchBreaches.com", u:"https://frenchbreaches.com" },
    ],
  },

  {
    id: 2, annee:"2024", date:"Février 2024",
    org:"CAF – Caisse d'Allocations Familiales", secteur:"Service public", gravite:"élevée",
    victimes:"600 000 allocataires",
    donnees:["Identifiants CAF","Données personnelles","Informations prestations"],
    vecteur:"Credential stuffing – groupe LulzSec France",
    desc:"Le groupe LulzSec France accède aux comptes de 600 000 allocataires en recyclant des identifiants/mots de passe dérobés lors de fuites précédentes (credential stuffing). Aucune intrusion directe dans l'infrastructure CAF n'est constatée.",
    impact:"Risque de fraude aux prestations sociales et d'usurpation d'identité. La CAF invite ses usagers à modifier leur mot de passe et à activer la double authentification. L'incident relance le débat sur la réutilisation des mots de passe.",
    sources:[
      { l:"jedha.co – Cyberattaques France", u:"https://www.jedha.co/formation-cybersecurite/liste-des-organisations-victimes-dune-cyberattaque-en-2024" },
      { l:"Cybermalveillance.gouv.fr", u:"https://www.cybermalveillance.gouv.fr" },
    ],
  },

  {
    id: 3, annee:"2024", date:"Mars 2024",
    org:"LDLC", secteur:"Commerce", gravite:"modérée",
    victimes:"Plusieurs centaines de milliers de clients",
    donnees:["Nom / Prénom","E-mail","Adresse postale","Téléphone"],
    vecteur:"Accès non autorisé à la base clients",
    desc:"L'enseigne informatique LDLC signale le 1er mars 2024 une violation de données clients. Des informations personnelles sont mises en circulation avant que la société ne sécurise l'accès.",
    impact:"Les données permettent des campagnes de phishing ciblées en usurpant LDLC (fausses promotions, faux suivi de commande). Notification de la CNIL effectuée.",
    sources:[
      { l:"FrenchBreaches.com – Archives", u:"https://frenchbreaches.com/archives.php" },
      { l:"jedha.co", u:"https://www.jedha.co/formation-cybersecurite/liste-des-organisations-victimes-dune-cyberattaque-en-2024" },
    ],
  },

  {
    id: 4, annee:"2024", date:"Mars 2024",
    org:"France Travail (ex-Pôle Emploi)", secteur:"Service public", gravite:"critique",
    victimes:"43 millions de personnes",
    donnees:["N° Sécurité sociale","Nom / Prénom","Date de naissance","Identifiant France Travail","E-mail","Adresse postale","Téléphone"],
    vecteur:"Intrusion via un prestataire tiers habilité",
    desc:"Le 13 mars, France Travail annonce une violation touchant potentiellement 43 millions d'inscrits actuels et anciens. L'accès frauduleux passe par un prestataire disposant de droits légitimes sur le SI — typique des attaques supply chain.",
    impact:"L'une des plus grandes fuites de l'État français. Avec le numéro de sécurité sociale inclus, le risque d'usurpation d'identité est maximal. La CNIL engage des contrôles formels. Lettre-plainte proposée aux victimes avec le ministère de l'Intérieur.",
    sources:[
      { l:"France Travail – Communiqué", u:"https://www.francetravail.fr" },
      { l:"CNIL", u:"https://www.cnil.fr" },
      { l:"Cybermalveillance.gouv.fr – Bilan 2024", u:"https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/2024-violations-donnees-personnelles" },
    ],
  },

  {
    id: 5, annee:"2024", date:"Mars 2024",
    org:"Fédération Française de Football (FFF)", secteur:"Sport & Loisirs", gravite:"élevée",
    victimes:"Centaines de milliers de licenciés",
    donnees:["Nom / Prénom","E-mail","Date de naissance","Coordonnées","Numéro de licence"],
    vecteur:"Accès non autorisé à la base de données licenciés",
    desc:"Le 21 mars 2024, la FFF signale une fuite de grande ampleur touchant sa base de licenciés. Joueurs, éducateurs et officiels sont concernés. La fuite est revendiquée sur des forums cybercriminels et les données rapidement mises en vente.",
    impact:"Cybermalveillance.gouv.fr publie un article dédié et met une lettre-plainte à disposition. Les données permettent du phishing très crédible en usurpant la FFF ou des clubs affiliés.",
    sources:[
      { l:"Cybermalveillance.gouv.fr – Bilan 2024", u:"https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/2024-violations-donnees-personnelles" },
      { l:"jedha.co", u:"https://www.jedha.co/formation-cybersecurite/liste-des-organisations-victimes-dune-cyberattaque-en-2024" },
    ],
  },

  {
    id: 6, annee:"2024", date:"Août 2024",
    org:"Boutiques des Musées nationaux (Louvre, Grand Palais…)", secteur:"Luxe & Culture", gravite:"modérée",
    victimes:"Clients des boutiques de 40 musées nationaux",
    donnees:["Données clients boutiques","Coordonnées","Historique d'achat"],
    vecteur:"Ransomware visant un prestataire commun des boutiques muséales",
    desc:"Le 3 août 2024, un ransomware frappe le prestataire gérant les e-boutiques de 40 musées français dont le Louvre et le Grand Palais. L'attaque survient intentionnellement à quelques jours de l'ouverture des Jeux Olympiques de Paris.",
    impact:"Interruption des boutiques en ligne, données clients potentiellement exfiltrées. Illustre le risque de la supply chain attack et la vulnérabilité accrue lors de grands événements médiatisés.",
    sources:[
      { l:"jedha.co – Cyberattaques 2024", u:"https://www.jedha.co/formation-cybersecurite/liste-des-organisations-victimes-dune-cyberattaque-en-2024" },
      { l:"FrenchBreaches.com", u:"https://frenchbreaches.com" },
    ],
  },

  {
    id: 7, annee:"2024", date:"Septembre 2024",
    org:"Boulanger · Cultura · Truffaut · Cybertek · Grosbill",
    secteur:"Commerce", gravite:"élevée",
    victimes:"~30 millions de lignes au total (plusieurs enseignes)",
    donnees:["Nom / Prénom","E-mail","Adresse postale","Téléphone","Historique de commande"],
    vecteur:"Prestataire logistique commun compromis — attaque supply chain (hacker Horror404x)",
    desc:"Entre le 7 et le 13 septembre, un enchaînement de fuites frappe plusieurs grandes enseignes françaises : Boulanger (27M lignes revendiquées), Cultura (1,5M comptes), Truffaut (270K), Grosbill et Cybertek. Toutes se défaussent sur un prestataire logistique commun compromis. Un seul hacker, Horror404x, revendique l'ensemble.",
    impact:"Vague de phishing personnalisée (fausses notifications de livraison, faux remboursements). Démontre que cibler un seul prestataire peut compromettre simultanément une dizaine d'enseignes. CNIL notifiée pour chaque enseigne.",
    sources:[
      { l:"MacGeneration – Analyse", u:"https://www.macg.co/services/2024/09/boulanger-cultura-et-dautres-sites-annoncent-une-fuite-de-donnees-145925" },
      { l:"Cybermalveillance.gouv.fr – Bilan 2024", u:"https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/2024-violations-donnees-personnelles" },
      { l:"FrenchBreaches.com – Archives", u:"https://frenchbreaches.com/archives.php" },
    ],
  },

  {
    id: 8, annee:"2024", date:"Septembre 2024",
    org:"Assurance Retraite", secteur:"Finance", gravite:"élevée",
    victimes:"Centaines de milliers de retraités",
    donnees:["Nom / Prénom","N° Sécurité sociale","Date de naissance","Montant de retraite","Coordonnées"],
    vecteur:"Même prestataire que la vague Boulanger/Cultura (Horror404x)",
    desc:"L'Assurance Retraite est frappée dans le même sillage que la vague commerce de septembre 2024. La base contient des informations financières sensibles liées aux pensions, ciblant une population plus âgée et souvent moins avertie des risques cyber.",
    impact:"Le profil des victimes (retraités) les rend particulièrement vulnérables aux arnaques téléphoniques en usurpation de la Sécurité sociale (vishing). Risque d'escroqueries au faux conseiller bancaire amplifié.",
    sources:[
      { l:"FrenchBreaches.com – Archives", u:"https://frenchbreaches.com/archives.php" },
      { l:"Korben.info – Bilan 2024-2025", u:"https://korben.info/hacks-france-2025-bilan.html" },
    ],
  },

  {
    id: 9, annee:"2024", date:"Septembre 2024",
    org:"SFR / RED by SFR", secteur:"Télécom", gravite:"élevée",
    victimes:"~3,6 millions d'abonnés",
    donnees:["Nom / Prénom","E-mail","Adresse postale","Téléphone","Données contractuelles"],
    vecteur:"Exfiltration revendiquée sur Telegram par un groupe cybercriminel",
    desc:"SFR subit une seconde fuite significative (après 2023). Un groupe publie sur Telegram des échantillons des données comme preuve avant de proposer la base à la vente. RED by SFR est également touché. SFR minimise l'incident dans sa communication.",
    impact:"Données assez riches pour du phishing très ciblé. ARCEP et CNIL informées. L'incident illustre l'insuffisance de la remédiation post-incident et la tendance des opérateurs télécom à sous-estimer les fuites.",
    sources:[
      { l:"ZATAZ.com", u:"https://www.zataz.com" },
      { l:"FrenchBreaches.com – Archives", u:"https://frenchbreaches.com/archives.php" },
    ],
  },

  {
    id: 10, annee:"2024", date:"Septembre 2024",
    org:"Meilleurtaux", secteur:"Finance", gravite:"élevée",
    victimes:"Plusieurs centaines de milliers de clients",
    donnees:["Nom / Prénom","E-mail","Revenus déclarés","Situation professionnelle","Projet immobilier","Informations de crédit"],
    vecteur:"Accès non autorisé à la base prospects / clients",
    desc:"Le 27 septembre 2024, le comparateur financier Meilleurtaux signale une fuite incluant des données financières détaillées : revenus, situation pro, type de projet immobilier — bien plus riches qu'une fuite classique nom/e-mail.",
    impact:"Profil financier complet → arnaque au faux conseiller bancaire (vishing) ou fraude à l'emprunt très convaincante. La CNIL est notifiée.",
    sources:[
      { l:"jedha.co – Cyberattaques 2024", u:"https://www.jedha.co/formation-cybersecurite/liste-des-organisations-victimes-dune-cyberattaque-en-2024" },
      { l:"FrenchBreaches.com", u:"https://frenchbreaches.com" },
    ],
  },

  {
    id: 11, annee:"2024", date:"Octobre 2024",
    org:"Free (opérateur télécom)", secteur:"Télécom", gravite:"critique",
    victimes:"19,2 millions d'abonnés (dont 5,11M d'IBAN)",
    donnees:["Nom / Prénom","Date de naissance","E-mail","Adresse postale","Téléphone","IBAN (5,11M clients)"],
    vecteur:"Intrusion dans l'outil de gestion des abonnements",
    desc:"Mi-octobre 2024, Free confirme une violation massive de son CRM. Un fichier contenant 5,11 millions d'IBAN est mis en vente sur des forums cybercriminels en quelques heures. Free porte plainte. Un suspect est interpellé à Paris peu après.",
    impact:"Risque immédiat de prélèvements frauduleux sur les IBAN exposés. Les experts recommandent de surveiller les relevés bancaires et de signaler tout prélèvement inconnu. La CNIL ouvre une enquête formelle.",
    sources:[
      { l:"Numerama – Cyberguerre", u:"https://www.numerama.com/cyberguerre" },
      { l:"Cybermalveillance.gouv.fr – Bilan 2024", u:"https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/2024-violations-donnees-personnelles" },
      { l:"FrenchBreaches.com", u:"https://frenchbreaches.com" },
    ],
  },

  /* ╔═══════════════════ 2025 ══════════════════╗ */

  /* ╔══════════════════════════════ 2025 ══════════════════════════════╗ */

  {
    id: 12, annee:"2025", date:"Janvier – Février 2025",
    org:"Harvest (+ MAIF, BPCE, Caisse des Dépôts)", secteur:"Finance", gravite:"élevée",
    victimes:"Plusieurs centaines de milliers de clients (dont 70K avec numéro SS)",
    donnees:["N° Sécurité sociale","Coordonnées","Données contrats d'assurance","Informations bancaires"],
    vecteur:"Compromission du logiciel financier Harvest (supply chain)",
    desc:"Harvest, éditeur de logiciels utilisé par de nombreux acteurs financiers français, est compromis début 2025. Par effet de ricochet, des clients de la MAIF, BPCE et de la Caisse des Dépôts sont exposés. La Caisse des Dépôts rapporte 70 000 personnes touchées avec leur numéro de sécurité sociale.",
    impact:"Illustre une nouvelle fois le danger des attaques supply chain : un seul prestataire compromis = une grappe entière de clients exposés. L'ANSSI publie une alerte sur la sécurisation des logiciels métier financiers.",
    sources:[
      { l:"ITForBusiness – Carte des fuites 2025", u:"https://www.itforbusiness.fr/prestataires-comptes-legitimes-cloud-la-vraie-carte-des-fuites-de-donnees-personnelles-2025-102022" },
      { l:"Korben.info – Bilan 2024-2025", u:"https://korben.info/hacks-france-2025-bilan.html" },
    ],
  },

  {
    id: 13, annee:"2025", date:"Février – Mars 2025",
    org:"Chronopost · Mondial Relay · Colis Privé", secteur:"Transport", gravite:"modérée",
    victimes:"210 000+ clients (Chronopost seul)",
    donnees:["Nom / Prénom","E-mail","Adresse postale","Téléphone","Numéros de suivi de colis"],
    vecteur:"Accès à des bases de données clients via prestataires partagés",
    desc:"Plusieurs transporteurs français signalent des fuites en cascade début 2025. Chronopost confirme 210 000 clients concernés. Mondial Relay et Colis Privé sont également touchés dans un contexte similaire.",
    impact:"Les données de livraison permettent des arnaques à la fausse notification de colis (smishing). Phishing très efficace car les victimes attendent réellement des colis.",
    sources:[
      { l:"ITForBusiness – Fuites 2025", u:"https://www.itforbusiness.fr/prestataires-comptes-legitimes-cloud-la-vraie-carte-des-fuites-de-donnees-personnelles-2025-102022" },
      { l:"Pravda France – Liste 2025", u:"https://france.news-pravda.com/france/2025/12/29/169072.html" },
    ],
  },

  {
    id: 14, annee:"2025", date:"Mars – Avril 2025",
    org:"Intersport", secteur:"Sport & Loisirs", gravite:"critique",
    victimes:"3,4 millions de clients",
    donnees:["Nom / Prénom","E-mail","Adresse postale","Téléphone","Historique d'achats"],
    vecteur:"Accès via identifiants compromis revendus sur BreachForums",
    desc:"Intersport confirme mi-mars 2025 une cyberattaque ayant compromis les données de 3,4 millions de clients. La base est proposée à la vente sur BreachForums contre cryptomonnaies. Le vecteur : un identifiant d'accès légitime volé puis revendu, une porte déjà ouverte dans le SI.",
    impact:"Les coordonnées + historique d'achats sportifs permettent du phishing très personnalisé (faux remboursements, fausses promos sur l'équipement). CNIL notifiée.",
    sources:[
      { l:"01net – Intersport cyberattaque", u:"https://www.01net.com" },
      { l:"ITForBusiness – Fuites 2025", u:"https://www.itforbusiness.fr/prestataires-comptes-legitimes-cloud-la-vraie-carte-des-fuites-de-donnees-personnelles-2025-102022" },
      { l:"FrenchBreaches.com", u:"https://frenchbreaches.com" },
    ],
  },

  {
    id: 15, annee:"2025", date:"Mars – Avril 2025",
    org:"Autosur (contrôle technique)", secteur:"Transport", gravite:"critique",
    victimes:"4 millions de personnes, 10 millions de plaques d'immatriculation",
    donnees:["Nom / Prénom","E-mail","Adresse postale","Téléphone","Plaque d'immatriculation"],
    vecteur:"Base de données mal sécurisée — exposition directe",
    desc:"Autosur confirme fin mars 2025 une fuite affectant 4 millions de personnes et exposant jusqu'à 10 millions de numéros de plaque d'immatriculation. La brèche vient d'une base mal sécurisée directement exposée sur Internet. Un hacker revend la base entière (12,3M de lignes) entre 5 000 et 7 500 dollars.",
    impact:"Combinaison plaque + identité + adresse = risque de ciblage physique (surveillance de domicile, vol de véhicule ciblé). La CNIL est notifiée. Un cas emblématique de sécurité par l'obscurité insuffisante.",
    sources:[
      { l:"Usine Digitale – Autosur fuite", u:"https://www.usine-digitale.fr/article/autosur-victime-d-une-fuite-de-donnees-4-millions-de-clients-concernes.N2229728" },
      { l:"ITForBusiness – Fuites 2025", u:"https://www.itforbusiness.fr/prestataires-comptes-legitimes-cloud-la-vraie-carte-des-fuites-de-donnees-personnelles-2025-102022" },
    ],
  },

  {
    id: 16, annee:"2025", date:"Avril 2025",
    org:"Conforama", secteur:"Commerce", gravite:"critique",
    victimes:"9,4 millions de clients",
    donnees:["Nom / Prénom","E-mail","Adresse postale","Téléphone","Historique d'achats","Données crédit"],
    vecteur:"Intrusion dans la base CRM clients",
    desc:"Conforama confirme en avril 2025 une fuite massive touchant 9,4 millions de clients. Le volume en fait l'un des incidents les plus importants du 1er semestre 2025. Les données comprennent l'historique complet des achats et, pour certains, des informations liées au crédit à la consommation.",
    impact:"L'historique d'achats mobilier/électroménager couplé aux informations de crédit permet des arnaques très ciblées (faux SAV, fausse assurance produit, fraude crédit). CNIL notifiée.",
    sources:[
      { l:"ITForBusiness – Fuites 2025", u:"https://www.itforbusiness.fr/prestataires-comptes-legitimes-cloud-la-vraie-carte-des-fuites-de-donnees-personnelles-2025-102022" },
      { l:"FrenchBreaches.com", u:"https://frenchbreaches.com" },
    ],
  },

  {
    id: 17, annee:"2025", date:"Printemps 2025",
    org:"Alain Afflelou · Easy Cash · Kiabi · La Poste",
    secteur:"Commerce", gravite:"modérée",
    victimes:"Afflelou : 1,5M · Easy Cash : 92K · Kiabi : 20K",
    donnees:["Nom / Prénom","E-mail","Adresse postale","Téléphone","Données programmes fidélité"],
    vecteur:"Vague d'accès non autorisés via prestataires CRM ou bases exposées",
    desc:"Le printemps 2025 voit une nouvelle vague de fuites dans la grande distribution et le commerce de détail. Alain Afflelou (1,5M), Easy Cash (92K) et Kiabi (20K) confirment chacun une violation. La Poste est également touchée, exposant des données d'expéditeurs et destinataires.",
    impact:"Phishing en cascade exploitant les données de fidélité pour des arnaques très personnalisées. Illustre la persistance des attaques sur le secteur commerce.",
    sources:[
      { l:"ITForBusiness – Fuites 2025", u:"https://www.itforbusiness.fr/prestataires-comptes-legitimes-cloud-la-vraie-carte-des-fuites-de-donnees-personnelles-2025-102022" },
      { l:"Pravda France – Liste 2025", u:"https://france.news-pravda.com/france/2025/12/29/169072.html" },
    ],
  },

  {
    id: 18, annee:"2025", date:"Été 2025",
    org:"Dior · Louis Vuitton · Cartier",
    secteur:"Luxe & Culture", gravite:"modérée",
    victimes:"Dior : ~20 000 clients VIP",
    donnees:["Nom / Prénom","E-mail","Adresse postale","Téléphone","Historique d'achats luxe"],
    vecteur:"Accès non autorisé aux bases de données clients",
    desc:"L'été 2025 voit le luxe français ciblé : Dior confirme un accès non autorisé à sa base de 20 000 clients. Louis Vuitton et Cartier sont également mentionnés dans des ventes de données sur les forums cybercriminels, avec des portefeuilles clients de grande valeur.",
    impact:"Le profil client très aisé augmente fortement le risque d'arnaques à la revente de luxe d'occasion, de fraudes sur les marchés secondaires et de ciblage physique. Risque d'image pour les marques concernées.",
    sources:[
      { l:"Korben.info – Bilan 2025", u:"https://korben.info/hacks-france-2025-bilan.html" },
      { l:"Pravda France – Liste 2025", u:"https://france.news-pravda.com/france/2025/12/29/169072.html" },
    ],
  },

  {
    id: 19, annee:"2025", date:"Été 2025",
    org:"Sorbonne Université · CNFPT · Agences Régionales de Santé (+8)",
    secteur:"Éducation", gravite:"élevée",
    victimes:"Dizaines de milliers d'étudiants, agents et patients",
    donnees:["Nom / Prénom","E-mail institutionnel","Données académiques","Informations médicales (ARS)"],
    vecteur:"Accès non autorisés sur des infrastructures publiques sous-investies en sécurité",
    desc:"L'été 2025 voit une vague frapper l'enseignement supérieur et la santé publique. La Sorbonne Université est touchée, le CNFPT (formation des agents territoriaux) aussi, et plus de 8 ARS (Agences Régionales de Santé) confirment des violations incluant des données médicales.",
    impact:"Données médicales des ARS : risque de discrimination à l'emploi, pression psychologique, arnaques ciblant des patients vulnérables. Données académiques : usurpation d'identité d'étudiants pour fraudes aux bourses.",
    sources:[
      { l:"Korben.info – Bilan 2025", u:"https://korben.info/hacks-france-2025-bilan.html" },
      { l:"webabusedefense.com – Bilan 2025", u:"https://www.webabusedefense.com/post/2025-restera-comme-une-ann%C3%A9e-charni%C3%A8re" },
    ],
  },

  {
    id: 20, annee:"2025", date:"Décembre 2025",
    org:"Pass'Sport – Ministère des Sports", secteur:"Service public", gravite:"critique",
    victimes:"3,5 millions de foyers (22M lignes de données)",
    donnees:["Nom / Prénom","Date de naissance","E-mail","Adresse postale","Téléphone","N° Sécurité sociale","IBAN"],
    vecteur:"Compromission de la plateforme Pass'Sport croisant les bases CAF + MSA + CNOUS",
    desc:"Le 19 décembre 2025, un fichier de 22 millions de lignes est mis en vente sur un forum criminel. Initialement attribué à la CAF (qui dément), la fuite provient en réalité de la plateforme du Ministère des Sports gérant Pass'Sport. Elle cumule 4 ans d'historique de 3 foyers distincts.",
    impact:"Combinaison IBAN + numéro SS + coordonnées = un des cas les plus dangereux de 2025. Fraudes financières directes et usurpation d'identité sophistiquée sont possibles dès le lendemain.",
    sources:[
      { l:"Next.ink – Analyse Pass'Sport", u:"https://next.ink/brief_article/le-ministere-des-sports-confirme-une-fuite-de-donnees-concernant-35-millions-de-foyers/" },
      { l:"jedha.co", u:"https://www.jedha.co/formation-cybersecurite/liste-des-organisations-victimes-dune-cyberattaque-en-2024" },
      { l:"FrenchBreaches.com", u:"https://frenchbreaches.com" },
    ],
  },

  {
    id: 21, annee:"2025", date:"Décembre 2025",
    org:"France Travail – Missions Locales", secteur:"Service public", gravite:"élevée",
    victimes:"1,6 million de jeunes en insertion",
    donnees:["Nom / Prénom","Date de naissance","Coordonnées","Données de suivi professionnel"],
    vecteur:"Accès via prestataire tiers habilité (même vecteur qu'en mars 2024)",
    desc:"Le 1er décembre 2025, France Travail signale une seconde violation en moins de deux ans. 1,6 million de jeunes accompagnés par le réseau des Missions Locales sont concernés. Même vecteur d'attaque qu'en 2024 : un prestataire tiers avec accès légitimes.",
    impact:"Données de jeunes en insertion professionnelle : profils de vulnérabilité sociale → arnaques à l'emploi fictif, faux organismes de formation, phishing ciblé. La CNIL et le Parlement sont saisis.",
    sources:[
      { l:"jedha.co", u:"https://www.jedha.co/formation-cybersecurite/liste-des-organisations-victimes-dune-cyberattaque-en-2024" },
      { l:"FrenchBreaches.com", u:"https://frenchbreaches.com" },
    ],
  },

  {
    id: 22, annee:"2025", date:"Décembre 2025",
    org:"Ministère de l'Intérieur – TAJ & FPR", secteur:"Sécurité/État", gravite:"critique",
    victimes:"Fichiers judiciaires sensibles (pas de chiffre public)",
    donnees:["Antécédents judiciaires (TAJ)","Fichier des Personnes Recherchées (FPR)","Correspondances internes"],
    vecteur:"Intrusion dans les serveurs de messagerie interne du ministère",
    desc:"Le 11 décembre 2025, une intrusion est détectée dans la messagerie interne du Ministère de l'Intérieur. Des fichiers hautement sensibles sont accédés : le TAJ (antécédents judiciaires) et le FPR (personnes recherchées). Un suspect de 22 ans est interpellé.",
    impact:"Compromission de fichiers de police judiciaire : possible identification de témoins protégés, compromission d'enquêtes en cours, revente à des organisations criminelles. Incident de sécurité nationale. Le SGDSN est informé.",
    sources:[
      { l:"jedha.co – Cyberattaques", u:"https://www.jedha.co/formation-cybersecurite/liste-des-organisations-victimes-dune-cyberattaque-en-2024" },
      { l:"FrenchBreaches.com", u:"https://frenchbreaches.com" },
    ],
  },

  /* ╔═══════════════════ 2026 ══════════════════╗ */

  /* ╔══════════════════════════════ 2026 ══════════════════════════════╗ */

  {
    id: 24,
    annee: "2026",
    date: "9–16 janvier 2026",
    org: "HubEE – DINUM (plateforme d'échange de documents de l'État)",
    secteur: "Service public",
    gravite: "élevée",
    victimes: "70 000 dossiers · 160 000 documents administratifs exfiltrés",
    donnees: ["Pièces d'identité","Justificatifs de domicile","Actes d'état civil","Données d'identification","Pièces justificatives (démarches Service-public.gouv.fr)"],
    vecteur: "Intrusion sur HubEE détectée le 9 janvier — mode opératoire non détaillé par la DINUM",
    desc: "Le 16 janvier 2026, la DINUM confirme avoir détecté le 9 janvier une intrusion sur HubEE, la plateforme qui assure le transit des flux documentaires entre administrations et usagers pour les démarches en ligne via service-public.gouv.fr. 70 000 dossiers (160 000 documents) exfiltrés avant détection. La plateforme est rétablie le 12 janvier avec MFA obligatoire pour les admins. Les données volées incluent pièces d'identité, justificatifs de domicile et actes d'état civil.",
    impact: "Documents d'identité officiels exfiltrés → usurpation d'identité complète possible. Touche le cœur de la dématérialisation administrative française. Service-public.gouv.fr n'est pas directement compromis, mais les usagers ayant effectué des démarches en ligne récentes sont concernés.",
    sources: [
      { l:"DINUM – Communiqué officiel", u:"https://www.numerique.gouv.fr/sinformer/espace-presse/incident-hubee/" },
      { l:"IT-Connect – Analyse technique", u:"https://www.it-connect.fr/piratage-hubee-letat-confirme-la-fuite-de-160-000-documents-avec-des-donnees-sensibles/" },
      { l:"Journal du Geek – HubEE", u:"https://www.journaldugeek.com/2026/01/19/cyberattaque-sur-hubee-letat-reconnait-une-fuite-de-donnees-sensibles/" },
    ],
  },

  {
    id: 25, annee:"2026", date:"Janvier 2026",
    org:"Free / Free Mobile – Sanction CNIL", secteur:"Télécom", gravite:"critique",
    victimes:"24 millions d'abonnés (combiné)",
    donnees:["Données personnelles complètes","IBAN (Free)","Informations contractuelles"],
    vecteur:"Suivi de la fuite d'octobre 2024 — sanction administrative",
    desc:"Le 14 janvier 2026, la CNIL prononce des sanctions record contre Free Mobile (27M€) et Free (15M€) pour les violations de données de 2024. Au total, 24 millions d'abonnés sont concernés. C'est l'une des amendes RGPD les plus élevées prononcées en France.",
    impact:"Signal fort : la CNIL commence à infliger des amendes dissuasives. Jurisprudence importante pour la protection des données des abonnés télécom. Les opérateurs sont désormais contraints de renforcer drastiquement leur sécurité.",
    sources:[
      { l:"sharknews.fr – Fuites 2026", u:"https://www.sharknews.fr/fuites-donnees-epidemie-2026-2/" },
      { l:"CNIL", u:"https://www.cnil.fr" },
    ],
  },

  {
    id: 23,
    annee: "2026",
    date: "1er janvier 2026",
    org: "OFII — Office Français de l'Immigration et de l'Intégration",
    secteur: "Service public",
    gravite: "critique",
    victimes: "~2,1 millions d'étrangers résidant en France",
    donnees: ["Nom / Prénom","Adresse postale","E-mail","Téléphone","Données de parcours CIR","Formations linguistiques suivies"],
    vecteur: "Compromission d'un opérateur prestataire chargé des cours de langue (Contrat d'Intégration Républicaine) — revendiqué sur Breach Forums",
    desc: "Le 1er janvier 2026, un hacker revendique sur Breach Forums la vente de ~2 millions de lignes de données OFII. L'organisme confirme rapidement la compromission via un sous-traitant disposant d'accès dans le cadre du Contrat d'Intégration Républicaine (CIR), dispositif obligatoire pour les étrangers souhaitant s'installer durablement en France. Le directeur général confirme au Monde que le SI de l'OFII n'a pas été directement compromis.",
    impact: "Données d'une population particulièrement vulnérable — étrangers en cours d'intégration — exposées sur le dark web. Risques d'escroqueries usurpant l'OFII, de harcèlement administratif ou d'exploitation lors de renouvellement de titre de séjour.",
    sources: [
      { l:"Usine Digitale – Confirmation OFII", u:"https://www.usine-digitale.fr/cybersecurite/loffice-francais-de-limmigration-et-de-lintegration-vise-par-une-cyberattaque-un-sous-traitant-en-cause.LD4AQUJ3ABDWPJWGD2ID62H6E4.html" },
      { l:"Banque des Territoires – Série noire État", u:"https://www.banquedesterritoires.fr/fuite-de-donnees-personnelles-la-serie-noire-continue-pour-letat" },
      { l:"jedha.co – Cyberattaques 2026", u:"https://www.jedha.co/formation-cybersecurite/liste-des-organisations-victimes-dune-cyberattaque-en-2024" },
    ],
  },

  {
    id: 26,
    annee: "2026",
    date: "19 janvier 2026",
    org: "URSSAF — API DPAE (Déclaration Préalable à l'Embauche)",
    secteur: "Service public",
    gravite: "critique",
    victimes: "Jusqu'à 12 millions de salariés français",
    donnees: ["Nom / Prénom","Date de naissance","Numéro SIRET employeur","Date d'embauche","Coordonnées"],
    vecteur: "Identifiants d'un compte partenaire institutionnel compromis — accès à l'API DPAE fondu dans le trafic légitime",
    desc: "Le 19 janvier 2026, l'URSSAF détecte un accès non autorisé à l'API DPAE, réservée à ses partenaires institutionnels. Les pirates ont obtenu les identifiants d'un partenaire légitime et se sont connectés sans déclencher d'alerte. L'URSSAF précise que son SI n'a 'pas été compromis au sens strict', mais qu'un accès autorisé a été détourné. 12 millions de salariés potentiellement concernés.",
    impact: "12 millions de salariés exposés. Données combinées (nom + employeur + date d'embauche) permettent des arnaques au faux conseiller RH ultra-crédibles. Illustre le danger des API partenaires non surveillées comportementalement (UEBA).",
    sources: [
      { l:"Journal du Geek – URSSAF 12M", u:"https://www.journaldugeek.com/2026/01/20/lurssaf-victime-dune-fuite-de-donnees-massives-12-millions-de-personnes-sont-concernees/" },
      { l:"Clubic – Analyse impact", u:"https://www.clubic.com/actualite-596026-l-urssaf-victime-d-une-gigantesque-fuite-de-donnees-jusqu-a-12-millions-de-salaries-concernes-alors-que-faire.html" },
      { l:"Next.ink – Alerte", u:"https://next.ink/brief_article/nouvelle-fuite-de-donnees-a-lurssaf-12-millions-de-victimes-potentielles/" },
    ],
  },

  {
    id: 27,
    annee: "2026",
    date: "30 janvier 2026",
    org: "ManoMano (e-commerce bricolage & jardinage)",
    secteur: "Commerce",
    gravite: "critique",
    victimes: "37,8 millions de clients",
    donnees: ["Nom / Prénom","E-mail","Numéro de téléphone","Historique complet des échanges avec le support client"],
    vecteur: "Compromission d'un compte agent du prestataire support (Zendesk – Tunis) — hacker alias 'Indra'",
    desc: "En janvier 2026, 'Indra' compromet le compte d'un agent du sous-traitant support de ManoMano (Zendesk, Tunis). 37,8 millions de comptes clients avec leurs données de contact et leurs échanges complets avec le service client sont exfiltrés. ManoMano confirme l'incident à BleepingComputer, précisant qu'aucun mot de passe n'est concerné. Un des plus grands incidents supply chain sur un prestataire support de 2026.",
    impact: "Accès aux échanges complets = réclamations, adresses de livraison, problèmes rencontrés : mine d'or pour du phishing ultra-personnalisé. Montre que la compromission d'un seul agent offshore expose 38M de clients.",
    sources: [
      { l:"TechRadar – ManoMano breach 38M", u:"https://www.techradar.com/pro/security/manomano-data-breach-massive-diy-chain-incident-impacts-38-million-customers-heres-what-we-know" },
      { l:"jedha.co – Cyberattaques 2026", u:"https://www.jedha.co/formation-cybersecurite/liste-des-organisations-victimes-dune-cyberattaque-en-2024" },
    ],
  },

  {
    id: 28, annee:"2026", date:"Février 2026",
    org:"Basic-Fit France", secteur:"Sport & Loisirs", gravite:"élevée",
    victimes:"~1 million de membres",
    donnees:["Nom / Prénom","E-mail","Téléphone","Données d'adhésion","Données bancaires pour certains"],
    vecteur:"Double attaque : prestataire CRM MaSalleDeSport (Fév) puis systèmes propres",
    desc:"Basic-Fit est touché deux fois : d'abord via MaSalleDeSport (prestataire CRM de 2000 clubs) compromis en février, puis via ses propres systèmes peu après. Le hacker avait directement envoyé des e-mails aux adhérents, prouvant son accès aux données.",
    impact:"Données bancaires pour une partie des membres. Risques de phishing en usurpation du club, de fraudes sur les abonnements et d'arnaques à la résiliation. Contexte aggravant : Basic-Fit venait d'annoncer 5M de membres dans 12 pays.",
    sources:[
      { l:"Usine Digitale – Basic-Fit", u:"https://www.usine-digitale.fr/cybersecurite/fuite-de-donnees-200-000-membres-des-salles-de-sport-basic-fit-concernes-par-un-vol-de-donnees-personnelles-suite-a-un-piratage-informatique.IVSATA4ETVCQNFQKLTROHBDIEY.html" },
      { l:"FrenchBreaches.com", u:"https://frenchbreaches.com/blog/categorie/fuites-de-donnees" },
    ],
  },

  {
    id: 29, annee:"2026", date:"Mars 2026",
    org:"CROUS – Mes Rendez-Vous étudiants", secteur:"Éducation", gravite:"critique",
    victimes:"774 000 personnes (dont 139 000 avec pièces d'identité)",
    donnees:["Nom / Prénom","E-mail","Date de naissance","Passeports / CNI (139K)","Attestations","Données sociales étudiantes"],
    vecteur:"Groupe DumpSec — exfiltration de 198 Go de données via mesrdv.etudiant.gouv.fr",
    desc:"Le 24 mars 2026, le réseau des CROUS confirme l'exfiltration de données depuis Mes Rendez-Vous. Le groupe DumpSec met en ligne 198 Go de données. 139 000 étudiants ont leurs pièces jointes dérobées (passeports, CNI, attestations). Simultanément, la Carte Jeune Occitanie est touchée (310 000 lycéens).",
    impact:"Pièces d'identité complètes → usurpation d'identité directe, ouverture de comptes bancaires frauduleux, souscriptions de crédits. L'un des incidents les plus graves car il concerne des mineurs et des documents officiels d'identité.",
    sources:[
      { l:"sharknews.fr – Fuites 2026", u:"https://www.sharknews.fr/fuites-donnees-epidemie-2026-2/" },
      { l:"FrenchBreaches.com", u:"https://frenchbreaches.com" },
    ],
  },

  {
    id: 30, annee:"2026", date:"Mars 2026",
    org:"Éducation nationale – Système COMPAS (agents)", secteur:"Éducation", gravite:"élevée",
    victimes:"243 000 agents (enseignants de toute la France)",
    donnees:["Nom / Prénom","Adresse postale","Téléphone","E-mail professionnel"],
    vecteur:"Compromission du système COMPAS de gestion des personnels",
    desc:"Fin mars 2026, Le Monde révèle la compromission du système COMPAS qui gère les personnels de l'Éducation nationale. 243 000 enseignants de toute la France voient leurs coordonnées personnelles publiées sur des sites de revente. Même semaine : piratage de la Carte Jeune Occitanie (310 000 jeunes).",
    impact:"Les enseignants sont exposés à du harcèlement ciblé, des arnaques par usurpation de l'EN, ou pire : du ciblage physique à domicile. Le MINDEF et le SGDSN sont alertés.",
    sources:[
      { l:"sharknews.fr – Fuites 2026", u:"https://www.sharknews.fr/fuites-donnees-epidemie-2026-2/" },
      { l:"Localtis.info – ANTS & EduConnect", u:"https://www.banquedesterritoires.fr/fuite-de-donnees-sur-le-portail-ants-des-milliers-dusagers-potentiellement-concernes" },
    ],
  },

  {
    id: 31,
    annee: "2026",
    date: "Mars 2026",
    org: "Vacancéole (locations de vacances)",
    secteur: "Tourisme",
    gravite: "modérée",
    victimes: "Clients Vacancéole (périmètre exact non confirmé)",
    donnees: ["Nom / Prénom","E-mail","Téléphone","Dates de séjour","Numéro de dossier de réservation","Montant de la réservation"],
    vecteur: "Accès non autorisé via un prestataire technique tiers — du 16 au 20 mars 2026",
    desc: "Vacancéole, spécialiste de la location de vacances en France, est victime d'un incident de sécurité impliquant un prestataire technique externe. L'accès non autorisé s'est produit entre le 16 et le 20 mars 2026 et a exposé des données clients liées à des réservations récentes. Aucune donnée bancaire ni adresse postale n'est impliquée selon l'enseigne. L'incident illustre la vulnérabilité structurelle du tourisme numérisé : en déléguant leurs outils à des prestataires, les acteurs délèguent aussi, sans le maîtriser, leur capital de confiance.",
    impact: "Le niveau de détail des données exposées (dates exactes de séjour, numéro de dossier, montant) permet de construire des scénarios de fraude très crédibles — arnaques au « solde de séjour à régler », fausses notifications de confirmation. Les clients n'ont souvent aucun moyen de savoir qu'un prestataire invisible a accédé à leurs données.",
    sources: [
      { l:"cyberattaque.org – Vacancéole", u:"https://www.cyberattaque.org/vacanceole-nouvelle-fuite-de-clients-dans-le-secteur-du-tourisme/" },
      { l:"TourMag.com – Analyse", u:"https://www.tourmag.com/Vacanceole-piratee-quand-celui-qui-parle-en-votre-nom-vous-expose-en-silence-ABO_a131250.html" },
    ],
  },

  {
    id: 32,
    annee: "2026",
    date: "25 mars 2026",
    org: "SIA — Système d'Information sur les Armes (Ministère de l'Intérieur)",
    secteur: "Sécurité/État",
    gravite: "critique",
    victimes: "62 511 armes + identité des détenteurs légaux",
    donnees: ["Nom / Prénom des détenteurs","Adresse postale","E-mail","Téléphone","Marque / modèle / calibre de l'arme","Classification légale","Historique de transactions"],
    vecteur: "Compte professionnel d'une armurerie utilisatrice du SIA compromis — confirmé SCAE + Assemblée nationale",
    desc: "Le 25 mars 2026, FrenchBreaches alerte qu'un hacker propose à la vente 62 511 armes répertoriées avec l'identité de leurs détenteurs légaux. La fuite est confirmée par le SCAE (Service Central des Armes et Explosifs) et fait l'objet de deux questions écrites à l'Assemblée nationale. Un compte professionnel d'armurerie a été compromis, permettant l'extraction des données commerciales du SIA. L'incident s'inscrit dans une série ciblant les fichiers d'armes en France (FFTir oct. 2025, chasseurs janv. 2026).",
    impact: "Incident parmi les plus graves de 2026 : identité + adresse + type d'arme = risque de cambriolages ciblés planifiés. L'Assemblée nationale le signale explicitement dans deux questions écrites. Les données liées à des activités légales sensibles (port d'arme) deviennent une cible délibérée.",
    sources: [
      { l:"Assemblée nationale – Question n°14027", u:"https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE14027.pdf" },
      { l:"Assemblée nationale – Question n°14028", u:"https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE14028.pdf" },
      { l:"France-Chasse.com – Analyse SIA", u:"https://www.france-chasse.com/nos-actualites/26/03/25/sia-une-fuite-de-donnees-concernant-60-000-armes-signalee/" },
      { l:"FrenchBreaches.com – Alerte SIA", u:"https://frenchbreaches.com" },
    ],
  },

  // ✏️ AJOUTE UN NOUVEL INCIDENT ICI (copier ce bloc) :
  // { id: 32, annee:"2026", date:"", org:"", secteur:"Tourisme", gravite:"élevée",
  //   victimes:"", donnees:[], vecteur:"", desc:"", impact:"", sources:[] },

  {
    id: 33, annee:"2026", date:"Avril 2026",
    org:"Éducation nationale – ÉduConnect (élèves)", secteur:"Éducation", gravite:"critique",
    victimes:"3,5 millions d'élèves mineurs · 7,2M bulletins scolaires · 400K rapports ASSR2",
    donnees:["Nom / Prénom","Identifiant ÉduConnect","Établissement / Classe","Bulletins scolaires","Rapports ASSR2","E-mail élève"],
    vecteur:"Groupe DumpSec – faille IDOR sur l'API ÉduConnect (usurpation d'un agent administratif)",
    desc:"Le 14 avril 2026, le Ministère de l'Éducation nationale confirme que le groupe DumpSec a exploité une faille IDOR sur l'API ÉduConnect en usurpant l'identité d'un agent administratif. 7,2 millions de bulletins scolaires et 400 000 rapports ASSR2 sont exfiltrés. Concerne principalement des mineurs.",
    impact:"Bulletins scolaires = données sensibles sur les mineurs. L'IDOR (changer un simple numéro dans l'URL) reste une faille basique mais dévastatrice. La CNIL prend des mesures d'urgence. Le Ministère impose la réinitialisation des mots de passe ÉduConnect.",
    sources:[
      { l:"Ministère EN – Communiqué officiel", u:"https://www.education.gouv.fr/incident-de-securite-affectant-les-donnees-de-certains-eleves-de-l-education-nationale-504443" },
      { l:"FrenchBreaches.com – EduConnect", u:"https://frenchbreaches.com/alertes/educonnect-mnw545yji0dchbbduil" },
      { l:"sharknews.fr – Fuites 2026", u:"https://www.sharknews.fr/fuites-donnees-epidemie-2026-2/" },
    ],
  },

  {
    id: 34, annee:"2026", date:"Avril 2026",
    org:"ANTS – Agence Nationale des Titres Sécurisés", secteur:"Service public", gravite:"critique",
    victimes:"Jusqu'à 19 millions d'usagers",
    donnees:["Nom / Prénom complet","Date & lieu de naissance","E-mail personnel","Adresse postale","Téléphone","Identité vérifiée par l'État"],
    vecteur:"Faille IDOR sur l'API moncompte.ants.gouv.fr (hacker « breach3d »)",
    desc:"Le 15 avril 2026, l'ANTS (passeports, permis de conduire, cartes grises) détecte un incident. Le hacker « breach3d » exploite une vulnérabilité IDOR basique sur l'API officielle et exfiltre 18-19 millions d'enregistrements mis en vente sur un forum cybercriminel. L'ANTS alerte discrètement ses usagers pro, en minimisant l'ampleur.",
    impact:"Selon FrenchBreaches.com, potentiellement la plus grande fuite administrative de l'histoire française. Portrait civil quasi-exhaustif avec identité vérifiée par l'État → usurpation d'identité, fraudes administratives, phishing ultra-ciblé en usurpant l'administration.",
    sources:[
      { l:"Clubic – Analyse ANTS", u:"https://www.clubic.com/actualite-609775-l-ants-piratee-a-cause-d-une-faille-basique-et-19-millions-de-francais-en-font-les-frais-une-fois-de-plus.html" },
      { l:"FrenchBreaches.com – ANTS", u:"https://frenchbreaches.com/blog/fuite-massive-a-lants-jusqua-19-millions-de-donnees-sensibles-exposees" },
      { l:"Localtis.info", u:"https://www.banquedesterritoires.fr/fuite-de-donnees-sur-le-portail-ants-des-milliers-dusagers-potentiellement-concernes" },
    ],
  },

  {
    id: 35, annee:"2026", date:"Avril 2026",
    org:"Alltricks (e-commerce cyclisme)", secteur:"Commerce", gravite:"modérée",
    victimes:"821 000 clients",
    donnees:["Nom / Prénom","E-mail","Téléphone","Adresse postale","Date de naissance","Crédits / Points fidélité"],
    vecteur:"Accès non autorisé à la base de données clients",
    desc:"Un hacker revendique la mise en vente d'une base d'Alltricks (e-commerce sport outdoor) contenant 105 Mo de données pour 821 000 utilisateurs. Les points de fidélité et crédits sont inclus, permettant des fraudes directes sur la plateforme.",
    impact:"Phishing ciblé en usurpant Alltricks, détournement des crédits fidélité, tentatives de prise de contrôle des comptes clients. Incident documenté en détail par FrenchBreaches.com.",
    sources:[
      { l:"FrenchBreaches.com – Alltricks", u:"https://frenchbreaches.com/alertes/alltricks-mnsvt0e22rvm8pye3a" },
    ],
  },

  {
    id: 36,
    annee: "2026",
    date: "Avril – Mai 2026",
    org: "Cerballiance (laboratoires d'analyses médicales)",
    secteur: "Santé",
    gravite: "critique",
    victimes: "Plusieurs millions de patients",
    donnees: ["Nom / Prénom","Date de naissance","N° Sécurité sociale","Résultats d'analyses médicales","Ordonnances","Coordonnées"],
    vecteur: "Ransomware ciblant le système d'information des laboratoires",
    desc: "Cerballiance, l'un des principaux réseaux de laboratoires d'analyses médicales en France (plus de 600 laboratoires), est victime d'une attaque ransomware impactant son système d'information. Des données de patients — incluant des résultats d'analyses et des ordonnances — sont potentiellement exfiltrées avant chiffrement.",
    impact: "Les données médicales sont parmi les plus sensibles : résultats biologiques, pathologies chroniques, traitements. Risques de discrimination à l'assurance ou à l'emploi en cas de revente. La CNIL est notifiée. La continuité de service des laboratoires est temporairement impactée.",
    sources: [
      { l:"FrenchBreaches.com", u:"https://frenchbreaches.com/blog/categorie/fuites-de-donnees" },
      { l:"sharknews.fr – Fuites 2026", u:"https://www.sharknews.fr/fuites-donnees-epidemie-2026-2/" },
    ],
  },

  {
    id: 37,
    annee: "2026",
    date: "Avril 2026",
    org: "Nemea Groupe (résidences étudiantes, appart-hôtels, gestion locative)",
    secteur: "Tourisme",
    gravite: "élevée",
    victimes: "~330 000 clients, locataires et partenaires — 7 Go de données",
    donnees: ["Nom / Prénom","Date de naissance","Adresse postale","E-mail","Téléphone","IBAN (partiellement masqués)","Contrats & quittances","Données fiscales TVA","Documents administratifs"],
    vecteur: "Hacker ChimeraZ — exfiltration de 7 Go incluant documents contractuels et administratifs",
    desc: "Le hacker ChimeraZ revendique le 28 avril 2026 l'exfiltration de 7 Go de données attribuées au groupe Nemea (résidences étudiantes, appart-hôtels, gestion locative). La base contiendrait environ 330 000 lignes de données (baux, quittances, relances) dont les coordonnées de 12 590 personnes et entreprises. ChimeraZ propose la base complète à la vente pour 50 000 $ (environ 46 000 €). À ce stade, aucun communiqué officiel de Nemea n'a été publié.",
    impact: "La présence de documents contractuels complets (baux, quittances, données TVA) dépasse le simple risque de phishing : usurpation d'identité avancée, fraudes locatives, pression sur les locataires. ChimeraZ précise ne vendre que les bases avec des gigaoctets de documents — celles qui ont le plus de valeur sur le marché criminel.",
    sources: [
      { l:"FrenchBreaches.com – Alerte Nemea", u:"https://frenchbreaches.com/alertes/nemea-groupe-moik15b9vx3rf48rfaa" },
      { l:"cyberattaque.org – Nemea", u:"https://www.cyberattaque.org/groupe-nemea-330-000-clients-et-locataires-potentiellement-touches-par-une-fuite-de-donnees/" },
      { l:"ZATAZ.com – Profil ChimeraZ", u:"https://www.zataz.com/chimeraz-le-pirate-qui-cible-le-tourisme-francais/" },
    ],
  },

  {
    id: 38,
    annee: "2026",
    date: "Mai 2026",
    org: "Cdiscount",
    secteur: "Commerce",
    gravite: "élevée",
    victimes: "Estimé à plusieurs millions de comptes",
    donnees: ["Nom / Prénom","E-mail","Adresse postale","Téléphone","Historique de commandes"],
    vecteur: "Accès non autorisé à la base clients — revendication sur forum cybercriminel",
    desc: "Un acteur malveillant revendique l'accès et la vente d'une base de données clients de Cdiscount sur un forum cybercriminel. La base contiendrait des millions de comptes actifs avec coordonnées complètes et historiques de commandes. Cdiscount n'a pas encore publié de communiqué officiel au moment des premières publications.",
    impact: "Les données permettent du phishing très ciblé en usurpant Cdiscount (faux remboursements, fausses notifications de livraison). L'absence de communication officielle de l'entreprise est elle-même un signal d'alerte sur sa gestion de crise.",
    sources: [
      { l:"FrenchBreaches.com – Archives", u:"https://frenchbreaches.com/archives.php" },
      { l:"sharknews.fr – Fuites 2026", u:"https://www.sharknews.fr/fuites-donnees-epidemie-2026-2/" },
    ],
  },

  {
    id: 39,
    annee: "2026",
    date: "15 mai 2026",
    org: "Pierre & Vacances-Center Parcs (via filiale « La France du Nord au Sud » / Maeva)",
    secteur: "Tourisme",
    gravite: "critique",
    victimes: "4,5 millions de clients · 1,6 million de réservations · 10 ans d'historique",
    donnees: ["Nom / Prénom","Date de naissance","Téléphone","Numéro de dossier de réservation","Logement & dates de séjour","Historique de séjours","Commentaires clients","Nombre d'occupants"],
    vecteur: "Hacker ChimeraZ — 900 Mo de données JSON exfiltrées depuis la plateforme de réservation — accès pendant plusieurs semaines sans détection",
    desc: "Le groupe Pierre & Vacances-Center Parcs découvre l'incident le 14 mai 2026 et le confirme publiquement le lendemain. ChimeraZ revendique l'exploit sur un forum cybercriminel le 15 mai, affirmant avoir eu accès aux serveurs pendant plusieurs semaines sans être détecté, récupérant 900 Mo de données JSON couvrant 38 945 résidences et hébergements. Sont potentiellement concernées les marques Center Parcs, Maeva Club, Maeva Home, ainsi que des partenaires comme Adagio City, Ushuaïa Villages, Odalys, Belambra et Sunparks. Groupe coté en Bourse : plainte contre X déposée, CNIL notifiée.",
    impact: "Timing délibérément choisi à quelques semaines des grandes vacances d'été. Pas de données bancaires ni d'e-mails dans la fuite, mais la combinaison nom + téléphone + dates de séjour + hébergement exact suffit à des campagnes de phishing téléphonique ultra-crédibles (faux service client, faux remboursement, fausse confirmation). 4,5 millions de vacanciers exposés à des arnaques personnalisées cet été.",
    sources: [
      { l:"Pierre & Vacances – Communiqué officiel", u:"https://www.groupepvcp.com" },
      { l:"Le Parisien – Enquête fuite", u:"https://www.leparisien.fr" },
      { l:"Journal du Geek – Analyse impact", u:"https://www.journaldugeek.com/2026/05/19/pierre-vacances-center-parcs-45-millions-de-clients-pirates-que-vont-devenir-vos-donnees/" },
      { l:"FrenchBreaches.com – Alerte", u:"https://frenchbreaches.com" },
    ],
  },

  {
    id: 40,
    annee: "2026",
    date: "16 mai 2026",
    org: "Belambra Clubs (groupe Caravelle) — 44 clubs de vacances en France",
    secteur: "Tourisme",
    gravite: "élevée",
    victimes: "~402 000 personnes dont ~360 000 données liées à des mineurs",
    donnees: ["Nom / Prénom","E-mail","Téléphone","Informations de réservation","Dates d'arrivée/départ","Formules de restauration réservées","Nombre d'adultes et d'enfants","Données associées à des mineurs","Clubs et sites touristiques"],
    vecteur: "Hacker ChimeraZ — 6 mois de données (novembre 2025 – mai 2026) · 41 000 réservations détaillées · 42 000 réservations clients",
    desc: "Le lendemain de la fuite Pierre & Vacances, ChimeraZ revendique un accès aux systèmes de Belambra Clubs. L'enseigne (44 clubs de vacances en France, groupe Caravelle) confirme à l'AFP le 16 mai 2026 un « incident de sécurité ayant entraîné un accès frauduleux à une partie de ses infrastructures numériques ainsi qu'à certaines données relatives aux dossiers de réservation ». Aucun mot de passe ni coordonnée bancaire n'est concerné. Les données couvrent 6 mois, de novembre 2025 à mai 2026.",
    impact: "Le chiffre le plus préoccupant : ~360 000 données liées à des mineurs. Les familles sont ciblées avec des informations précises sur leurs enfants (prénom, âge, séjour). Risque d'ingénierie sociale ciblant les parents via de faux rappels de clubs. Belambra prend les mesures requises et notifie la CNIL.",
    sources: [
      { l:"FrenchBreaches.com – Alerte Belambra", u:"https://frenchbreaches.com/alertes/belambra-mp7e4b2vi0qvd5dypxa" },
      { l:"Clubic – Hécatombe tourisme français", u:"https://www.clubic.com/actualite-613192-hecatombe-dans-le-secteur-du-tourisme-francais-avec-plusieurs-grands-noms-frappes-par-des-fuites-de-donnees.html" },
      { l:"Belambra – Confirmation AFP", u:"https://www.belambra.fr" },
    ],
  },

  {
    id: 41,
    annee: "2026",
    date: "17-18 mai 2026",
    org: "Gîtes de France (via prestataire informatique Itea)",
    secteur: "Tourisme",
    gravite: "élevée",
    victimes: "~389 000 clients · données couvrant 1995 à 2026 (30 ans d'historique)",
    donnees: ["Nom / Prénom","E-mail","Adresse postale","Téléphone","Dates et nombre de nuitées","Informations de réservation","Informations sur les occupants"],
    vecteur: "Hacker ChimeraZ via le prestataire informatique Itea (logiciel centrales de réservation départementales) — Guadeloupe, Haute-Garonne et Cantal identifiés",
    desc: "Troisième acteur du tourisme français en trois jours. Le 17 mai 2026, FrenchBreaches révèle la fuite. Gîtes de France confirme à l'AFP le 18 mai : un accès frauduleux a eu lieu via son prestataire informatique Itea, utilisé par certaines centrales de réservation départementales. Le même hacker ChimeraZ est impliqué dans les trois incidents tourisme, comme l'a confirmé à l'AFP le fondateur de FrenchBreaches après échange sur messagerie sécurisée. Les données couvrent plus de 30 ans, de 1995 à 2026. Aucune donnée bancaire n'est concernée. Plainte annoncée.",
    impact: "« La France est une passoire en matière de cybersécurité » — déclaration du hacker ChimeraZ rapportée à l'AFP. L'enchaînement de 3 acteurs majeurs du tourisme en 72 heures, tous victimes du même hacker, révèle une campagne structurée exploitant des failles similaires dans les systèmes de réservation touristique. Les 389 000 clients reçoivent une notification le 18 mai. Risque principal : arnaques au paiement de séjour en usurpant Gîtes de France.",
    sources: [
      { l:"FrenchBreaches.com – Alerte Gîtes de France", u:"https://frenchbreaches.com/alertes/g-tes-de-france-mp9daijhcepjm8xjiwe" },
      { l:"France 3 – Confirmation AFP", u:"https://france3-regions.franceinfo.fr/occitanie/haute-garonne/toulouse/cyberattaque-massive-chez-gites-de-france-pres-de-400-000-clients-concernes-par-le-vol-de-donnees-troisieme-acteur-du-tourisme-hacke-en-3-jours-3352276.html" },
      { l:"CNews – Ce qu'il faut savoir", u:"https://www.cnews.fr/france/2026-05-18/la-france-est-une-passoire-en-matiere-de-cybersecurite-ce-quil-faut-savoir-de" },
      { l:"Clubic – Hécatombe tourisme", u:"https://www.clubic.com/actualite-613192-hecatombe-dans-le-secteur-du-tourisme-francais-avec-plusieurs-grands-noms-frappes-par-des-fuites-de-donnees.html" },
    ],
  },

  /* ╔══════════════ VAGUE ÉTAT FRANÇAIS — JANVIER 2026 ════════════════╗
     En 3 semaines, 3 administrations et leurs prestataires subissent
     des fuites en cascade — absence de moindre privilège dans les API.
  ╚═══════════════════════════════════════════════════════════════════╝ */

  {
    id: 42, annee:"2026", date:"2026 (en cours)",
    org:"Assuréa · Brit Hotel · Logis Hotels · DB Telecom",
    secteur:"Finance", gravite:"élevée",
    victimes:"Assuréa : 150 Go · Brit Hotel : 682K · Logis Hotels : 600K · DB Telecom : 2,8M",
    donnees:["Nom / Prénom","IBAN (Assuréa)","Contrats sur 8 ans","E-mail","Historique réservations","Données techniques (DB Telecom)"],
    vecteur:"Accès non autorisés multisecteurs, données revendues sur forums cybercriminels",
    desc:"2026 voit une nouvelle vague toucher l'assurance, l'hôtellerie et les télécoms. Assuréa perd 150 Go de données clients incluant des IBAN et 8 ans de contrats. Brit Hotel (682K) et Logis Hotels (600K) exposent 10-14 ans d'historique de réservations. DB Telecom perd 2,8M de profils couvrant 1999-2026.",
    impact:"IBAN + contrats d'assurance = arnaques à la résiliation frauduleuse et fraudes financières directes. Les historiques de réservation hôtelière révèlent les habitudes de déplacement, facilitant des ciblages physiques.",
    sources:[
      { l:"FrenchBreaches.com – Fuites", u:"https://frenchbreaches.com/blog/categorie/fuites-de-donnees" },
    ],
  },

  // ✏️ AJOUTE UN NOUVEL INCIDENT ICI en copiant ce bloc :
  // {
  //   id: 42,
  //   annee: "2026",          // "2024" | "2025" | "2026"
  //   date: "Mois AAAA",
  //   org: "Nom de l'organisation",
  //   secteur: "Commerce",    // voir SECTEURS_COLOR pour les options
  //   gravite: "élevée",      // "critique" | "élevée" | "modérée"
  //   victimes: "X millions",
  //   donnees: ["Type 1", "Type 2"],
  //   vecteur: "Comment les attaquants sont entrés",
  //   desc: "Ce qui s'est passé...",
  //   impact: "Conséquences...",
  //   sources: [{ l:"Nom", u:"https://..." }],
  // },

  {
    id: 43,
    annee: "2026",
    date: "Bilan T1 2026",
    org: "Baromètre InCyber / CNIL — chiffres officiels 2025-2026",
    secteur: "Service public",
    gravite: "modérée",
    victimes: "Toutes les organisations et citoyens français",
    donnees: ["Toutes catégories confondues"],
    vecteur: "Synthèse officielle des violations notifiées à l'autorité de contrôle",
    desc: "La CNIL officialise 6 167 notifications de violations en 2025 (+9,5 % vs 2024), un record absolu. Le Baromètre InCyber 2026 (partenariat CNIL + Hexatrust) recense 8 613 violations sur un an (+45 % vs 2024). Au T1 2026, déjà 2 730 violations enregistrées. Les violations touchant plus d'un million de personnes ont doublé en un an (quarantaine). Le T1 2026 compte 54 000 incidents de sécurité (+37 % vs T1 2025). La CNIL annonce un renforcement drastique de ses contrôles et sanctions, en particulier envers les bases dépassant un million de personnes.",
    impact: "Mutation structurelle : les cybercriminels ciblent désormais les hubs (prestataires, logiciels mutualisés) plutôt que des cibles isolées. L'IA 'automatise, industrialise et démocratise les attaques' selon la CNIL. Conséquence : 'les contrôles et sanctions vont fortement s'accentuer en 2026'. Les organisations doivent désormais démontrer des mesures techniques concrètes — pas seulement les déclarer.",
    sources: [
      { l:"CNIL – Bilan 2025 officiel", u:"https://www.cnil.fr" },
      { l:"Baromètre InCyber 2026 – IT Social", u:"https://itsocial.fr/cybersecurite/cybersecurite-articles/barometre-incyber-2026-8-613-violations-en-un-an-le-risque-tiers-et-la-gestion-de-crise-restent-les-angles-morts/" },
      { l:"ICI.fr – Record violations 2025", u:"https://www.ici.fr/infos/societe/cybersecurite-nombre-record-de-violations-de-donnees-en-2025-en-hausse-de-pres-de-10-en-france-selon-la-cnil-4197768" },
    ],
  },

  /* ╔══════════════ VAGUE TOURISME — MAI 2026 (hacker ChimeraZ) ════════╗
     Un seul acteur malveillant (ChimeraZ) frappe 5 acteurs majeurs du
     tourisme français en l'espace de quelques jours avant les vacances d'été.
     "Il a dit avoir agi pour montrer à quel point la France est une passoire
     en matière de cybersécurité." — fondateur de FrenchBreaches à l'AFP
  ╚═══════════════════════════════════════════════════════════════════════╝ */

  // ✏️ AJOUTE UN NOUVEL INCIDENT ICI (copier ce bloc) :
  // { id:44, annee:"2026", date:"", org:"", secteur:"Tourisme", gravite:"élevée",
  //   victimes:"", donnees:[], vecteur:"", desc:"", impact:"", sources:[] },


];

/* ═══════════════════════════════════════════════════════════
   STATUTS DE CONFIRMATION — par ID d'incident
   ✏️ Met à jour ici si tu obtiens une confirmation officielle

   "confirmée"  → Organisation / CNIL / État a communiqué officiellement
   "partielle"  → Partiellement confirmée : incident reconnu mais ampleur
                  contestée, ou seule une partie des org. a confirmé
   "revendiquée"→ Uniquement revendiquée par un hacker ou un forum ;
                  aucune confirmation publique de l'organisation ciblée
═══════════════════════════════════════════════════════════ */
const STATUTS = {
  1: { s:"confirmée",   note:"Communiqué CNIL + enquête ouverte" },
  2: { s:"confirmée",   note:"Reconnu par la CAF ; Cybermalveillance.gouv.fr" },
  3: { s:"confirmée",   note:"LDLC a informé ses clients directement" },
  4: { s:"confirmée",   note:"CNIL enquête + sanction 5 M€ (jan. 2026)" },
  5: { s:"confirmée",   note:"Cybermalveillance.gouv.fr + lettre-plainte disponible" },
  6: { s:"confirmée",   note:"Confirmation presse : musées et prestataire reconnus" },
  7: { s:"confirmée",   note:"Chaque enseigne a publié un communiqué client" },
  8: { s:"confirmée",   note:"Assurance Retraite a notifié la CNIL" },
  9: { s:"partielle",   note:"SFR a minimisé l'incident sans en confirmer l'ampleur réelle" },
  10: { s:"confirmée",   note:"Meilleurtaux a notifié la CNIL et ses clients" },
  11: { s:"confirmée",   note:"Free a confirmé + sanction CNIL 15 M€ (jan. 2026)" },
  12: { s:"confirmée",   note:"MAIF et BPCE ont confirmé via communiqués officiels" },
  13: { s:"partielle",   note:"Chronopost confirmé (210K) ; Mondial Relay et Colis Privé moins documentés" },
  14: { s:"confirmée",   note:"Intersport a publié un communiqué officiel" },
  15: { s:"confirmée",   note:"Autosur a publié un communiqué + notifié la CNIL" },
  16: { s:"confirmée",   note:"Conforama a publié un communiqué client et notifié la CNIL (fév. 2025)" },
  17: { s:"partielle",   note:"Afflelou confirmé ; Easy Cash, Kiabi et La Poste partiellement" },
  18: { s:"partielle",   note:"Dior a confirmé (20K clients) ; Louis Vuitton et Cartier non confirmés" },
  19: { s:"partielle",   note:"Sorbonne et CNFPT confirmés ; toutes les ARS non documentées" },
  20: { s:"confirmée",   note:"Ministère des Sports + Next.ink + CAF ont confirmé" },
  21: { s:"confirmée",   note:"France Travail a notifié la CNIL et informé les victimes" },
  22: { s:"confirmée",   note:"Question parlementaire officielle + suspect interpellé" },
  24: { s:"confirmée",   note:"DINUM – communiqué officiel numerique.gouv.fr du 16 janv. 2026" },
  25: { s:"confirmée",   note:"Sanction CNIL publiée le 14 janv. 2026 (42 M€ total)" },
  23: { s:"confirmée",   note:"OFII + directeur général confirmé au Monde + revendication BreachForums" },
  26: { s:"confirmée",   note:"URSSAF alerte officielle du 19 janv. 2026 + ministre informé" },
  27: { s:"confirmée",   note:"ManoMano confirmé à BleepingComputer + notifications clients envoyées" },
  28: { s:"confirmée",   note:"Basic-Fit a communiqué officiellement sur l'incident" },
  29: { s:"confirmée",   note:"CROUS a confirmé + Science & Vie + 198 Go exfiltrés" },
  30: { s:"confirmée",   note:"Le Monde + Localtis + Ministère EN ont confirmé" },
  31: { s:"partielle",   note:"Incident via prestataire confirmé en interne ; aucun communiqué public officiel de Vacancéole retrouvé" },
  32: { s:"partielle",   note:"Confirmé SCAE + Assemblée nationale ; SIA lui-même non piraté, via armurerie partenaire" },
  33: { s:"confirmée",   note:"Communiqué officiel du Ministère de l'Éducation nationale" },
  34: { s:"partielle",   note:"ANTS a confirmé l'incident ; le chiffre 19 M non officiellement confirmé" },
  35: { s:"revendiquée", note:"Aucun communiqué d'Alltricks ; seule revendication hacker sur forum" },
  36: { s:"partielle",   note:"Cerballiance a confirmé l'incident aux autorités ; ampleur exacte non précisée" },
  37: { s:"revendiquée", note:"Aucun communiqué officiel de Nemea ; seule revendication ChimeraZ sur forum (7 Go, 50 000 $)" },
  38: { s:"revendiquée", note:"Aucun communiqué officiel de Cdiscount ; seule revendication sur forum" },
  39: { s:"confirmée",   note:"Pierre & Vacances a confirmé publiquement le 15 mai 2026 + CNIL notifiée + plainte déposée" },
  40: { s:"confirmée",   note:"Belambra a confirmé à l'AFP le 16 mai 2026 + mesures correctives prises + CNIL notifiée" },
  41: { s:"confirmée",   note:"Gîtes de France a confirmé à l'AFP le 18 mai 2026 + plainte + clients notifiés" },
  42: { s:"revendiquée", note:"Sources uniquement FrenchBreaches.com ; aucune confirmation officielle" },
  43: { s:"confirmée",   note:"Données officielles CNIL (6 167 notifications) + Baromètre InCyber 2026" },
  // ✏️ Ajoute ici le statut de chaque nouvel incident
};

/* Config visuelle des statuts */
const STATUT_CFG = {
  confirmée:   { icon:"✅", label:"Confirmée",   bg:"rgba(34,197,94,0.12)",  txt:"#4ade80", bord:"rgba(34,197,94,0.28)"  },
  partielle:   { icon:"⚠️", label:"Partielle",   bg:"rgba(250,204,21,0.11)", txt:"#facc15", bord:"rgba(250,204,21,0.28)" },
  revendiquée: { icon:"❓", label:"Revendiquée", bg:"rgba(148,163,184,0.1)", txt:"#a09ec0", bord:"rgba(148,163,184,0.22)"},
};

/* ═══════════════════════════════════════════════════════════
   COMPOSANTS RÉUTILISABLES (UI)
═══════════════════════════════════════════════════════════ */
function Badge({ label }) {
  return (
    <span style={{ display:"inline-block", padding:"3px 10px", borderRadius:999, fontSize:12, fontWeight:500, background:"rgba(124,58,237,0.15)", color:"#a78bfa", border:"1px solid rgba(124,58,237,0.3)", margin:"3px" }}>
      {label}
    </span>
  );
}

function BadgeGravite({ g }) {
  const c = G[g] || G.modérée;
  return <span style={{ padding:"2px 10px", borderRadius:999, fontSize:11, fontWeight:700, background:c.bg, color:c.txt, border:`1px solid ${c.bord}`, letterSpacing:"0.04em" }}>{c.badge}</span>;
}

function BadgeSecteur({ s }) {
  const c = SECTEURS_COLOR[s] || { bg:"rgba(255,255,255,0.06)", txt:"#a09ec0", bord:"rgba(255,255,255,0.1)" };
  return <span style={{ padding:"2px 10px", borderRadius:999, fontSize:11, fontWeight:600, background:c.bg, color:c.txt, border:`1px solid ${c.bord}` }}>{s}</span>;
}

/* Badge statut de confirmation */
function BadgeStatut({ id, compact=false }) {
  const entry = STATUTS[id];
  if (!entry) return null;
  const c = STATUT_CFG[entry.s];
  return (
    <span title={entry.note} style={{
      display:"inline-flex", alignItems:"center", gap:4,
      padding: compact ? "2px 8px" : "3px 10px",
      borderRadius:999, fontSize:11, fontWeight:600,
      background:c.bg, color:c.txt, border:`1px solid ${c.bord}`,
      cursor:"help", whiteSpace:"nowrap",
    }}>
      {c.icon} {c.label}
    </span>
  );
}

function CarteProjet({ p, i }) {
  const [open, setOpen] = useState(false);
  const [hov,  setHov]  = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background:"#1e1b2e", borderRadius:14,
        border:`1px solid ${hov||open ? "rgba(124,58,237,0.4)" : "rgba(255,255,255,0.07)"}`,
        overflow:"hidden", transition:"all 0.25s",
        transform: hov ? "translateY(-3px)" : "translateY(0)",
        boxShadow: hov||open ? "0 8px 36px rgba(124,58,237,0.14)" : "none",
        animationDelay:`${i*0.1}s`,
      }}
      className="fiu"
    >
      {/* ── En-tête ── */}
      <div style={{ padding:"22px 24px 18px" }}>
        {/* Ligne du haut : badge catégorie + année */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <span style={{
            padding:"3px 10px", borderRadius:999, fontSize:11, fontWeight:700,
            background:`${p.badgeColor}22`, color:p.badgeColor,
            border:`1px solid ${p.badgeColor}44`,
          }}>{p.badge}</span>
          <span style={{ fontSize:12, color:"#7c7a9a", fontFamily:"monospace" }}>{p.annee}</span>
        </div>

        {/* Titre */}
        <h3 style={{ margin:"0 0 8px", fontSize:16, color:"#ede9f8", fontWeight:700, lineHeight:1.3 }}>
          {p.titre}
        </h3>

        {/* Contexte */}
        <p style={{ margin:"0 0 12px", fontSize:11, color:"#5a587a", textTransform:"uppercase", letterSpacing:"0.08em", fontWeight:600 }}>
          {p.context}
        </p>

        {/* Description */}
        <p style={{ margin:"0 0 16px", fontSize:13, color:"#a09ec0", lineHeight:1.7 }}>
          {p.desc}
        </p>

        {/* Badges technos */}
        <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
          {p.tech.map(t => <Badge key={t} label={t} />)}
        </div>
      </div>

      {/* ── Pied de carte : bouton détails + lien GitHub ── */}
      <div style={{
        display:"flex", justifyContent:"space-between", alignItems:"center",
        padding:"12px 24px", borderTop:"1px solid rgba(255,255,255,0.05)",
        background:"rgba(255,255,255,0.02)",
      }}>
        <button onClick={() => setOpen(!open)} style={{
          background:"none", border:"none", cursor:"pointer", fontFamily:"inherit",
          fontSize:12, color:"#7c3aed", fontWeight:600, display:"flex", alignItems:"center", gap:5, padding:0,
        }}>
          <span style={{ fontSize:10, transform:open?"rotate(180deg)":"rotate(0deg)", transition:"transform 0.2s", display:"inline-block" }}>▼</span>
          {open ? "Masquer les détails" : "Voir les détails techniques"}
        </button>

        {p.lien ? (
          <a href={p.lien} target="_blank" rel="noreferrer" style={{
            display:"flex", alignItems:"center", gap:5, fontSize:12, color:"#a09ec0",
            textDecoration:"none", padding:"4px 10px", borderRadius:6,
            border:"1px solid rgba(255,255,255,0.08)", transition:"all 0.2s",
          }}>
            <span>⎋</span> GitHub
          </a>
        ) : (
          <span style={{ fontSize:11, color:"#5a587a", fontStyle:"italic" }}>Dossier projet</span>
        )}
      </div>

      {/* ── Détails dépliables ── */}
      {open && (
        <div style={{ padding:"16px 24px 20px", borderTop:"1px solid rgba(255,255,255,0.05)" }}>
          <p style={{ fontSize:11, color:"#5a587a", textTransform:"uppercase", letterSpacing:"0.1em", fontWeight:700, margin:"0 0 12px" }}>
            Fonctionnalités & réalisations
          </p>
          <ul style={{ margin:0, padding:0, listStyle:"none", display:"flex", flexDirection:"column", gap:7 }}>
            {p.details.map((d,j) => (
              <li key={j} style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
                <span style={{
                  flexShrink:0, marginTop:5, width:5, height:5, borderRadius:"50%",
                  background:p.badgeColor, boxShadow:`0 0 5px ${p.badgeColor}80`,
                }} />
                <span style={{ fontSize:13, color:"#ede9f8", lineHeight:1.65 }}>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function CarteStage({ s, i }) {
  const [open, setOpen]   = useState(false);
  const [tab,  setTab]    = useState("missions");
  const [hov,  setHov]    = useState(false);

  // Onglets — l'onglet média n'apparaît que si le stage a un champ media
  const tabs = [
    { id:"missions",      label:"Missions",           icon:"📋" },
    { id:"competences",   label:"Compétences",         icon:"⚡" },
    { id:"interventions", label:"Interventions clés",  icon:"🔧" },
    ...(s.media ? [{ id:"media", label: s.media.type === "maps" ? "🗺️ MyMaps" : "📊 Google Sheets", icon:"" }] : []),
  ];

  const tabBtnStyle = (active) => ({
    padding:"6px 14px", borderRadius:999, fontSize:12, fontWeight:600,
    cursor:"pointer", fontFamily:"inherit", border:"none",
    background: active ? "#7c3aed" : "rgba(255,255,255,0.05)",
    color:       active ? "#fff"    : "#7c7a9a",
    transition:"all 0.18s",
  });

  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background:"#1e1b2e", borderRadius:14,
        border:`1px solid ${open||hov ? "rgba(124,58,237,0.35)" : "rgba(255,255,255,0.07)"}`,
        overflow:"hidden", marginBottom:20,
        transition:"border-color 0.2s, box-shadow 0.2s",
        boxShadow: open||hov ? "0 4px 28px rgba(124,58,237,0.09)" : "none",
        animationDelay:`${i*0.12}s`,
      }}
      className="fiu"
    >
      {/* ── En-tête cliquable ── */}
      <div onClick={() => setOpen(!open)} style={{ padding:"22px 26px", cursor:"pointer" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:12 }}>
          <div style={{ flex:1 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", marginBottom:8 }}>
              <span style={{
                padding:"2px 10px", borderRadius:999, fontSize:11, fontWeight:700,
                background:"rgba(124,58,237,0.12)", color:"#a78bfa",
                border:"1px solid rgba(124,58,237,0.25)",
              }}>Stage n°{s.numero}</span>
              <span style={{ fontSize:12, color:"#7c3aed", fontWeight:600 }}>{s.periode}</span>
              {s.media && (
                <span style={{
                  padding:"2px 9px", borderRadius:999, fontSize:10, fontWeight:700,
                  background: s.media.type === "maps" ? "rgba(245,158,11,0.15)" : "rgba(52,211,153,0.12)",
                  color:       s.media.type === "maps" ? "#fbbf24" : "#34d399",
                  border:      s.media.type === "maps" ? "1px solid rgba(245,158,11,0.3)" : "1px solid rgba(52,211,153,0.3)",
                }}>
                  {s.media.type === "maps" ? "🗺️ Carte incluse" : "📊 Tableau inclus"}
                </span>
              )}
            </div>
            <h3 style={{ margin:"0 0 6px", fontSize:18, color:"#ede9f8", fontWeight:700 }}>{s.titre}</h3>
            <p style={{ margin:0, fontSize:13, color:"#7c7a9a", lineHeight:1.5 }}>
              🏢 <strong style={{ color:"#a09ec0" }}>{s.entreprise}</strong>
              <span style={{ margin:"0 6px", opacity:0.3 }}>·</span>{s.service}
              <span style={{ margin:"0 6px", opacity:0.3 }}>·</span>📍 {s.ville}
            </p>
            <div style={{ marginTop:12, display:"flex", flexWrap:"wrap" }}>
              {s.tech.map(t => <Badge key={t} label={t} />)}
            </div>
          </div>
          <span style={{
            fontSize:14, color:"#7c3aed", flexShrink:0, paddingTop:4,
            transform:open?"rotate(180deg)":"rotate(0deg)", transition:"transform 0.25s",
          }}>▼</span>
        </div>
      </div>

      {/* ── Corps dépliable ── */}
      {open && (
        <div style={{ borderTop:"1px solid rgba(255,255,255,0.05)", padding:"22px 26px 26px" }}>
          <p style={{ fontSize:14, color:"#a09ec0", lineHeight:1.8, margin:"0 0 22px" }}>{s.desc}</p>

          {/* Onglets */}
          <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:20 }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={tabBtnStyle(tab===t.id)}>
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          {/* ── Onglet Missions ── */}
          {tab === "missions" && (
            <ul style={{ margin:0, padding:0, listStyle:"none", display:"flex", flexDirection:"column", gap:8 }}>
              {s.missions.map((m, j) => (
                <li key={j} style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
                  <span style={{ flexShrink:0, marginTop:5, width:6, height:6, borderRadius:"50%", background:"#7c3aed", boxShadow:"0 0 6px rgba(124,58,237,0.5)" }} />
                  <span style={{ fontSize:13, color:"#ede9f8", lineHeight:1.65 }}>{m}</span>
                </li>
              ))}
            </ul>
          )}

          {/* ── Onglet Compétences ── */}
          {tab === "competences" && (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:10 }}>
              {s.competences.map((c, j) => (
                <div key={j} style={{ display:"flex", gap:10, alignItems:"flex-start", background:"rgba(124,58,237,0.06)", border:"1px solid rgba(124,58,237,0.15)", borderRadius:8, padding:"10px 14px" }}>
                  <span style={{ fontSize:14, flexShrink:0, marginTop:1 }}>⚡</span>
                  <span style={{ fontSize:13, color:"#ede9f8", lineHeight:1.6 }}>{c}</span>
                </div>
              ))}
            </div>
          )}

          {/* ── Onglet Interventions clés ── */}
          {tab === "interventions" && (
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              {s.interventions.map((iv, j) => (
                <div key={j} style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.07)", borderLeft:"3px solid #7c3aed", borderRadius:"0 10px 10px 0", padding:"14px 16px" }}>
                  <h4 style={{ margin:"0 0 7px", fontSize:13, color:"#a78bfa", fontWeight:700, display:"flex", alignItems:"center", gap:7 }}>
                    🔧 {iv.titre}
                  </h4>
                  <p style={{ margin:0, fontSize:13, color:"#a09ec0", lineHeight:1.7 }}>{iv.detail}</p>
                </div>
              ))}
            </div>
          )}

          {/* ── Onglet Média : MyMaps ou Google Sheets ── */}
          {tab === "media" && s.media && (() => {
            const isMaps   = s.media.type === "maps";
            const accent   = isMaps ? "#fbbf24" : "#34d399";
            const accentBg = isMaps ? "rgba(245,158,11,0.1)" : "rgba(52,211,153,0.08)";
            const accentBd = isMaps ? "rgba(245,158,11,0.25)" : "rgba(52,211,153,0.2)";
            return (
              <div>
                {/* Carte de description */}
                <div style={{ background:accentBg, border:`1px solid ${accentBd}`, borderRadius:12, padding:"16px 20px", marginBottom:20 }}>
                  <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
                    <span style={{ fontSize:26, flexShrink:0 }}>{isMaps ? "🗺️" : "📊"}</span>
                    <div style={{ flex:1 }}>
                      <p style={{ margin:"0 0 6px", fontSize:14, fontWeight:700, color:accent }}>{s.media.label}</p>
                      <p style={{ margin:0, fontSize:13, color:"#a09ec0", lineHeight:1.7 }}>{s.media.description}</p>
                      {s.media.url && (
                        <a href={s.media.url} target="_blank" rel="noopener noreferrer" style={{
                          display:"inline-flex", alignItems:"center", gap:5, marginTop:10,
                          fontSize:12, color:accent, textDecoration:"none", fontWeight:700,
                          padding:"5px 12px", borderRadius:6, background:accentBg, border:`1px solid ${accentBd}`,
                        }}>
                          ↗ Ouvrir dans Google {isMaps ? "Maps" : "Sheets"}
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Iframe embarqué responsive */}
                <div style={{
                  borderRadius:12, overflow:"hidden",
                  border:`1px solid ${accentBd}`,
                  background:"#13111f",
                  position:"relative",
                  ...(isMaps ? { paddingBottom:"62%", height:0 } : { height:"500px" }),
                }}>
                  <iframe
                    src={s.media.embedUrl}
                    title={s.media.label}
                    style={{
                      border:"none", borderRadius:12,
                      ...(isMaps
                        ? { position:"absolute", top:0, left:0, width:"100%", height:"100%" }
                        : { width:"100%", height:"500px", display:"block" }
                      ),
                    }}
                    allowFullScreen
                    loading="lazy"
                  />
                </div>

                {/* Note bas de page */}
                <p style={{ marginTop:10, fontSize:11, color:"#5a587a", textAlign:"center" }}>
                  {isMaps
                    ? "Carte interactive — cliquez sur un point pour afficher les détails du site"
                    : "Tableau de récolement — lecture seule · Certaines données peuvent avoir été anonymisées"
                  }
                </p>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}


/* ── Carte timeline (accordéon) ── */
function CarteFuite({ e, i, isLast }) {
  const [open, setOpen] = useState(false);
  const [hov, setHov]   = useState(false);
  const dot = G[e.gravite]?.dot || "#7c3aed";
  return (
    <div style={{ display:"flex", gap:0, animationDelay:`${i*0.06}s` }} className="fiu">
      {/* Axe timeline */}
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", marginRight:16, flexShrink:0 }}>
        <div style={{ width:12, height:12, borderRadius:"50%", marginTop:22, zIndex:1, background:dot, boxShadow:`0 0 8px ${dot}80`, border:`2px solid ${dot}` }} />
        {!isLast && <div style={{ width:2, flex:1, minHeight:20, marginTop:4, background:"linear-gradient(to bottom,rgba(255,255,255,0.08),transparent)" }} />}
      </div>

      {/* Contenu */}
      <div style={{ flex:1, paddingBottom:isLast?0:18 }}>
        <p style={{ fontSize:11, color:"#7c3aed", fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", margin:"0 0 6px", paddingTop:16 }}>
          {e.date}
        </p>
        <div
          onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
          style={{ background:"#1e1b2e", borderRadius:12, overflow:"hidden", border:`1px solid ${open||hov?"rgba(124,58,237,0.35)":"rgba(255,255,255,0.07)"}`, transition:"border-color 0.2s, box-shadow 0.2s", boxShadow:open||hov?"0 4px 28px rgba(124,58,237,0.1)":"none" }}
        >
          {/* En-tête */}
          <div onClick={() => setOpen(!open)} style={{ padding:"14px 18px", cursor:"pointer" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:10 }}>
              <div style={{ flex:1 }}>
                <h3 style={{ margin:"0 0 7px", fontSize:14, color:"#ede9f8", fontWeight:700, lineHeight:1.3 }}>{e.org}</h3>
                <div style={{ display:"flex", flexWrap:"wrap", alignItems:"center", gap:6 }}>
                  <BadgeGravite g={e.gravite} />
                  <BadgeSecteur s={e.secteur} />
                  <BadgeStatut id={e.id} compact />
                  <span style={{ fontSize:11, color:"#7c7a9a" }}>👥 {e.victimes}</span>
                </div>
              </div>
              <span style={{ fontSize:13, color:"#7c3aed", flexShrink:0, paddingTop:2, transform:open?"rotate(180deg)":"rotate(0deg)", transition:"transform 0.25s" }}>▼</span>
            </div>
          </div>

          {/* Corps dépliable */}
          {open && (
            <div style={{ borderTop:"1px solid rgba(255,255,255,0.05)", padding:"14px 18px 18px" }}>
              {/* Vecteur */}
              <div style={{ display:"flex", gap:8, marginBottom:10, alignItems:"baseline" }}>
                <span style={{ fontSize:11, fontWeight:700, color:"#5a587a", textTransform:"uppercase", letterSpacing:"0.07em", flexShrink:0 }}>Vecteur</span>
                <span style={{ fontSize:12, color:"#fb923c", fontWeight:500 }}>⚡ {e.vecteur}</span>
              </div>
              {/* Description */}
              <p style={{ fontSize:13, color:"#a09ec0", lineHeight:1.75, margin:"0 0 12px" }}>{e.desc}</p>
              {/* Données exposées */}
              <div style={{ marginBottom:12 }}>
                <p style={{ fontSize:11, fontWeight:700, color:"#5a587a", textTransform:"uppercase", letterSpacing:"0.07em", margin:"0 0 7px" }}>Données exposées</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                  {e.donnees.map(d => (
                    <span key={d} style={{ fontSize:11, padding:"2px 8px", borderRadius:5, background:"rgba(168,85,247,0.1)", color:"#c084fc", border:"1px solid rgba(168,85,247,0.2)" }}>{d}</span>
                  ))}
                </div>
              </div>
              {/* Impact */}
              <div style={{ background:"rgba(124,58,237,0.07)", borderLeft:"2px solid #7c3aed", padding:"9px 13px", borderRadius:"0 8px 8px 0", marginBottom:12 }}>
                <p style={{ fontSize:11, color:"#c4b5fd", fontWeight:700, margin:"0 0 4px", textTransform:"uppercase", letterSpacing:"0.07em" }}>Impact & Conséquences</p>
                <p style={{ fontSize:13, color:"#a09ec0", lineHeight:1.7, margin:0 }}>{e.impact}</p>
              </div>
              {/* Sources */}
              <div>
                <p style={{ fontSize:11, color:"#5a587a", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.07em", margin:"0 0 6px" }}>Sources</p>
                {e.sources.map(s => (
                  <a key={s.l} href={s.u} target="_blank" rel="noopener noreferrer" style={{ display:"flex", alignItems:"center", gap:5, fontSize:13, color:"#7c3aed", marginBottom:4, textDecoration:"none" }}>
                    <span style={{ fontSize:10 }}>↗</span>{s.l}
                  </a>
                ))}
              </div>

              {/* Note de confirmation */}
              {STATUTS[e.id] && (
                <div style={{
                  marginTop:12,
                  padding:"8px 12px",
                  borderRadius:8,
                  background: STATUT_CFG[STATUTS[e.id].s].bg,
                  border:`1px solid ${STATUT_CFG[STATUTS[e.id].s].bord}`,
                  display:"flex", alignItems:"flex-start", gap:8,
                }}>
                  <span style={{ fontSize:14, flexShrink:0 }}>{STATUT_CFG[STATUTS[e.id].s].icon}</span>
                  <div>
                    <span style={{ fontSize:11, fontWeight:700, color:STATUT_CFG[STATUTS[e.id].s].txt, display:"block", marginBottom:2 }}>
                      Statut : {STATUT_CFG[STATUTS[e.id].s].label.toUpperCase()}
                    </span>
                    <span style={{ fontSize:12, color:"#a09ec0" }}>{STATUTS[e.id].note}</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   APP PRINCIPALE
═══════════════════════════════════════════════════════════ */
export default function App() {
  const [sec, setSec]     = useState("accueil");
  const [menu, setMenu]   = useState(false);
  const [scroll, setScroll] = useState(false);
  const [annee, setAnnee]     = useState("Toutes");
  const [secteur, setSecteur] = useState("Tous");
  const [gravite, setGravite] = useState("Toutes");
  const [statut, setStatut]   = useState("Tous");

  useEffect(() => {
    const h = () => setScroll(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const nav = s => { setSec(s); setMenu(false); window.scrollTo({ top:0, behavior:"smooth" }); };

  const navItems = [
    { id:"accueil", l:"Accueil" }, { id:"projets", l:"Projets" },
    { id:"stages",  l:"Stages"  }, { id:"veille",  l:"Veille"  }, { id:"contact", l:"Contact" },
  ];

  // Filtrage de la timeline
  const annees   = ["Toutes","2024","2025","2026"];
  const secteurs = ["Tous", ...new Set(FUITES.map(f => f.secteur))];
  const liste = FUITES.filter(f =>
    (annee   === "Toutes" || f.annee   === annee)   &&
    (secteur === "Tous"   || f.secteur === secteur) &&
    (gravite === "Toutes" || f.gravite === gravite) &&
    (statut  === "Tous"   || (STATUTS[f.id]?.s || "") === statut)
  );

  // Stats dynamiques
  const nbCritique = FUITES.filter(f => f.gravite === "critique").length;
  const nb2024     = FUITES.filter(f => f.annee === "2024").length;
  const nb2025     = FUITES.filter(f => f.annee === "2025").length;
  const nb2026     = FUITES.filter(f => f.annee === "2026").length;

  const btnStyle = (active, col="#7c3aed") => ({
    padding:"5px 13px", borderRadius:999, fontSize:11, fontWeight:500,
    cursor:"pointer", fontFamily:"inherit", transition:"all 0.18s",
    background: active ? col : "transparent",
    color:       active ? "#13111f" : "#7c7a9a",
    border:      active ? `1px solid ${col}` : "1px solid rgba(255,255,255,0.09)",
  });

  return (
    <>
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        body{background:#13111f;color:#ede9f8;font-family:'Segoe UI',system-ui,sans-serif}
        ::-webkit-scrollbar{width:5px} ::-webkit-scrollbar-track{background:#13111f} ::-webkit-scrollbar-thumb{background:#7c3aed;border-radius:3px}
        @keyframes fiu{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        .fiu{animation:fiu 0.5s ease both}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
        .cur{animation:blink 1s infinite}
        .g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:18px}
        a{color:#7c3aed} a:hover{opacity:0.8}
        @media(max-width:640px){.dnav{display:none!important}.mbtn{display:flex!important}}
        @media(min-width:641px){.mmenu{display:none!important}.mbtn{display:none!important}}
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, background:scroll?"rgba(19,17,31,0.92)":"transparent", backdropFilter:scroll?"blur(12px)":"none", borderBottom:scroll?"1px solid rgba(255,255,255,0.06)":"none", transition:"all 0.3s", padding:"0 24px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height:58 }}>
          <button onClick={() => nav("accueil")} style={{ background:"none", border:"none", cursor:"pointer", fontSize:16, fontWeight:700, color:"#ede9f8" }}>
            {PROFIL.prenom} <span style={{ color:"#7c3aed" }}>{PROFIL.nom}</span>
          </button>
          <div className="dnav" style={{ display:"flex", gap:4 }}>
            {navItems.map(n => (
              <button key={n.id} onClick={() => nav(n.id)} style={{ background:"none", border:"none", cursor:"pointer", padding:"6px 13px", borderRadius:6, fontSize:14, color:sec===n.id?"#7c3aed":"#a09ec0", fontWeight:sec===n.id?600:400, transition:"color 0.2s" }}>{n.l}</button>
            ))}
          </div>
          <button className="mbtn" onClick={() => setMenu(!menu)} style={{ display:"none", background:"none", border:"none", cursor:"pointer", flexDirection:"column", gap:5, padding:4 }}>
            {[0,1,2].map(i => <span key={i} style={{ display:"block", width:22, height:2, background:"#ede9f8", borderRadius:2 }} />)}
          </button>
        </div>
        <div className="mmenu" style={{ display:menu?"flex":"none", flexDirection:"column", background:"rgba(19,17,31,0.97)", borderTop:"1px solid rgba(255,255,255,0.06)", padding:"8px 0" }}>
          {navItems.map(n => <button key={n.id} onClick={() => nav(n.id)} style={{ background:"none", border:"none", cursor:"pointer", padding:"12px 24px", textAlign:"left", fontSize:15, color:sec===n.id?"#7c3aed":"#ede9f8" }}>{n.l}</button>)}
        </div>
      </nav>

      <main style={{ maxWidth:1100, margin:"0 auto", padding:"76px 20px 56px" }}>

        {/* ══ ACCUEIL ══ */}
        {sec === "accueil" && (
          <div>
            <section style={{ minHeight:"80vh", display:"flex", flexDirection:"column", justifyContent:"center", paddingTop:40 }}>
              <p className="fiu" style={{ fontSize:12, color:"#7c3aed", letterSpacing:2, textTransform:"uppercase", marginBottom:14, fontWeight:600 }}>Portfolio BTS SIO · SISR</p>
              <h1 className="fiu" style={{ fontSize:"clamp(34px,6vw,66px)", fontWeight:800, lineHeight:1.1, marginBottom:18, animationDelay:"0.1s" }}>
                Bonjour, je suis<br /><span style={{ color:"#7c3aed" }}>{PROFIL.prenom} {PROFIL.nom}</span><span className="cur" style={{ color:"#7c3aed" }}>_</span>
              </h1>
              <p className="fiu" style={{ fontSize:17, color:"#7c7a9a", marginBottom:5, animationDelay:"0.2s" }}>{PROFIL.titre}</p>
              <p className="fiu" style={{ fontSize:13, color:"#5a587a", marginBottom:28, animationDelay:"0.25s" }}>{PROFIL.ecole} · {PROFIL.annee}</p>
              <p className="fiu" style={{ fontSize:16, color:"#a09ec0", lineHeight:1.75, maxWidth:560, marginBottom:36, animationDelay:"0.3s" }}>{PROFIL.bio}</p>
              <div className="fiu" style={{ display:"flex", gap:12, flexWrap:"wrap", animationDelay:"0.4s" }}>
                <button onClick={() => nav("projets")} style={{ background:"#7c3aed", color:"#fff", border:"none", borderRadius:8, padding:"11px 26px", fontSize:15, fontWeight:600, cursor:"pointer" }}>Voir mes projets →</button>
                <button onClick={() => nav("contact")} style={{ background:"transparent", color:"#ede9f8", border:"1px solid rgba(255,255,255,0.15)", borderRadius:8, padding:"11px 26px", fontSize:15, cursor:"pointer" }}>Me contacter</button>
              </div>
            </section>
            <section style={{ paddingTop:72 }}>
              <h2 className="fiu" style={{ fontSize:26, fontWeight:700, marginBottom:6 }}>Compétences</h2>
              <div style={{ width:36, height:3, background:"#7c3aed", borderRadius:2, marginBottom:30 }} />
              <div className="g2">
                {COMPETENCES.map((b,i) => (
                  <div key={b.cat} className="fiu" style={{ background:"#1e1b2e", borderRadius:12, border:"1px solid rgba(255,255,255,0.06)", padding:"18px 22px", animationDelay:`${i*0.08}s` }}>
                    <h3 style={{ fontSize:12, color:"#7c3aed", textTransform:"uppercase", letterSpacing:1, marginBottom:12, fontWeight:600 }}>{b.cat}</h3>
                    <div style={{ display:"flex", flexWrap:"wrap" }}>{b.items.map(t => <Badge key={t} label={t} />)}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ══ PROJETS ══ */}
        {sec === "projets" && (
          <section>
            <h2 className="fiu" style={{ fontSize:26, fontWeight:700, marginBottom:6 }}>Mes Projets</h2>
            <div style={{ width:36, height:3, background:"#7c3aed", borderRadius:2, marginBottom:8 }} />
            <p className="fiu" style={{ color:"#7c7a9a", fontSize:14, marginBottom:32, animationDelay:"0.1s" }}>Projets réalisés en formation BTS SIO et en autonomie.</p>
            <div className="g2">{PROJETS.map((p,i) => <CarteProjet key={p.titre} p={p} i={i} />)}</div>
          </section>
        )}

        {/* ══ STAGES ══ */}
        {sec === "stages" && (
          <section>
            <h2 className="fiu" style={{ fontSize:26, fontWeight:700, marginBottom:6 }}>Mes Stages</h2>
            <div style={{ width:36, height:3, background:"#7c3aed", borderRadius:2, marginBottom:8 }} />
            <p className="fiu" style={{ color:"#7c7a9a", fontSize:14, marginBottom:32, animationDelay:"0.1s" }}>
              6 stages réalisés entre 2022 et 2026 — GRETA · Cogep · DMSI Saint-Brieuc Armor Agglomération. Cliquez pour afficher le détail.
            </p>
            {[...STAGES].reverse().map((s,i) => <CarteStage key={s.numero} s={s} i={i} />)}
          </section>
        )}

        {/* ══ VEILLE ══ */}
        {sec === "veille" && (
          <section>
            <h2 className="fiu" style={{ fontSize:26, fontWeight:700, marginBottom:6 }}>Veille Technologique</h2>
            <div style={{ width:36, height:3, background:"#7c3aed", borderRadius:2, marginBottom:12 }} />

            {/* Intro */}
            <p className="fiu" style={{ fontSize:14, color:"#7c7a9a", lineHeight:1.75, maxWidth:700, marginBottom:32, animationDelay:"0.1s" }}>
              Thème : <strong style={{ color:"#a09ec0" }}>Fuites de données personnelles en France · 2024-2026</strong>.
              Suivi de {FUITES.length} incidents documentés : vecteurs d'attaque, données exposées, impact sur les citoyens.
              Sources principales : <a href="https://frenchbreaches.com" target="_blank" rel="noreferrer">FrenchBreaches.com</a>, CNIL, ANSSI, Cybermalveillance.gouv.fr.
            </p>

            {/* Stats */}
            <div className="fiu" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))", gap:10, marginBottom:28, animationDelay:"0.12s" }}>
              {[
                { v:FUITES.length, l:"Incidents total",   c:"#7c3aed" },
                { v:nbCritique,    l:"Niveau critique",   c:"#ef4444" },
                { v:nb2024,        l:"Incidents 2024",    c:"#fb923c" },
                { v:nb2025,        l:"Incidents 2025",    c:"#facc15" },
                { v:nb2026,        l:"Incidents 2026",    c:"#4ade80" },
                { v:">100M",       l:"Données exposées",  c:"#c084fc" },
              ].map(s => (
                <div key={s.l} style={{ background:"#1e1b2e", border:"1px solid rgba(255,255,255,0.07)", borderRadius:10, padding:"12px 14px", textAlign:"center" }}>
                  <p style={{ fontSize:22, fontWeight:800, color:s.c, margin:"0 0 3px" }}>{s.v}</p>
                  <p style={{ fontSize:11, color:"#7c7a9a", margin:0, lineHeight:1.3 }}>{s.l}</p>
                </div>
              ))}
            </div>

            {/* Outils de veille */}
            <div className="fiu" style={{ background:"#1e1b2e", border:"1px solid rgba(124,58,237,0.2)", borderRadius:12, padding:"18px 22px", marginBottom:28, animationDelay:"0.18s" }}>
              <h3 style={{ fontSize:14, fontWeight:700, color:"#ede9f8", marginBottom:14, display:"flex", alignItems:"center", gap:8 }}>
                🛠️ Méthodes &amp; Outils de veille utilisés
              </h3>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))", gap:8 }}>
                {OUTILS_VEILLE.map((o,i) => (
                  <div key={i} style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:8, padding:"9px 13px", transition:"border-color 0.2s", cursor:"default" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor="rgba(124,58,237,0.3)"}
                    onMouseLeave={e => e.currentTarget.style.borderColor="rgba(255,255,255,0.06)"}
                  >
                    {/* Nom de l'outil = lien cliquable vers le site */}
                    <a
                      href={o.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize:13, color:"#7c3aed", fontWeight:600, textDecoration:"none", display:"flex", alignItems:"center", gap:5, marginBottom:3 }}
                    >
                      <span>{o.icon} {o.nom}</span>
                      {/* Icône lien externe */}
                      <span style={{ fontSize:9, opacity:0.6 }}>↗</span>
                    </a>
                    <p style={{ fontSize:11, color:"#7c7a9a", margin:0, lineHeight:1.5 }}>{o.usage}</p>
                  </div>
                ))}
              </div>
              {/* ✏️ ZONE LIBRE — Décommente pour ajouter une note sur ta démarche */}
              {/*
              <div style={{ marginTop:14, padding:"11px 14px", background:"rgba(124,58,237,0.06)", borderRadius:8, borderLeft:"2px solid #7c3aed" }}>
                <p style={{ fontSize:13, color:"#a09ec0", margin:0, lineHeight:1.7, fontStyle:"italic" }}>
                  Ex. : "Je consulte FrenchBreaches.com et le CERT-FR tous les lundis matin.
                  Chaque incident notable est archivé dans une fiche Notion avec date, vecteur et impact."
                </p>
              </div>
              */}
            </div>

            {/* Titre timeline + légende */}
            <div className="fiu" style={{ marginBottom:16, animationDelay:"0.2s" }}>
              <h3 style={{ fontSize:16, fontWeight:600, color:"#ede9f8", marginBottom:10 }}>
                Chronologie des {FUITES.length} incidents · 2024-2026
              </h3>
              <div style={{ display:"flex", flexWrap:"wrap", gap:12, marginBottom:10 }}>
                {Object.entries(G).map(([k,v]) => (
                  <div key={k} style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <div style={{ width:9, height:9, borderRadius:"50%", background:v.dot, boxShadow:`0 0 6px ${v.dot}80` }} />
                    <span style={{ fontSize:11, color:"#7c7a9a" }}>{v.badge}</span>
                  </div>
                ))}
                <span style={{ fontSize:11, color:"#48465e", marginLeft:"auto" }}>▼ cliquer pour détailler</span>
              </div>
            </div>

            {/* Filtres Année */}
            <div className="fiu" style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:10, animationDelay:"0.22s" }}>
              <span style={{ fontSize:11, color:"#5a587a", alignSelf:"center", marginRight:4, fontWeight:600 }}>Année :</span>
              {["Toutes","2024","2025","2026"].map(a => <button key={a} onClick={() => setAnnee(a)} style={btnStyle(annee===a)}>{a}</button>)}
            </div>

            {/* Filtre Gravité */}
            <div className="fiu" style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:10, animationDelay:"0.23s" }}>
              <span style={{ fontSize:11, color:"#5a587a", alignSelf:"center", marginRight:4, fontWeight:600 }}>Gravité :</span>
              <button onClick={() => setGravite("Toutes")} style={btnStyle(gravite==="Toutes")}>Toutes</button>
              {Object.entries(G).map(([k,v]) => (
                <button key={k} onClick={() => setGravite(k)}
                  style={{
                    padding:"5px 13px", borderRadius:999, fontSize:11, fontWeight:600,
                    cursor:"pointer", fontFamily:"inherit", transition:"all 0.18s",
                    background: gravite===k ? v.dot : "transparent",
                    color:       gravite===k ? "#13111f" : v.txt,
                    border:      gravite===k ? `1px solid ${v.dot}` : `1px solid ${v.bord}`,
                  }}
                >
                  {v.badge}
                </button>
              ))}
            </div>

            {/* Filtre Statut de confirmation — 🆕 */}
            <div className="fiu" style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:10, animationDelay:"0.235s" }}>
              <span style={{ fontSize:11, color:"#5a587a", alignSelf:"center", marginRight:4, fontWeight:600 }}>Statut :</span>
              <button onClick={() => setStatut("Tous")} style={btnStyle(statut==="Tous")}>Tous</button>
              {Object.entries(STATUT_CFG).map(([k,v]) => (
                <button key={k} onClick={() => setStatut(k)} style={{
                  padding:"5px 13px", borderRadius:999, fontSize:11, fontWeight:600,
                  cursor:"pointer", fontFamily:"inherit", transition:"all 0.18s",
                  background: statut===k ? v.bg : "transparent",
                  color:       statut===k ? v.txt : "#7c7a9a",
                  border:      statut===k ? `1px solid ${v.bord}` : "1px solid rgba(255,255,255,0.09)",
                }}>
                  {v.icon} {v.label}
                </button>
              ))}
            </div>

            {/* Filtres Secteur */}
            <div className="fiu" style={{ display:"flex", flexWrap:"wrap", gap:7, marginBottom:24, animationDelay:"0.24s" }}>
              <span style={{ fontSize:11, color:"#5a587a", alignSelf:"center", marginRight:4, fontWeight:600 }}>Secteur :</span>
              {secteurs.map(s => {
                const col = SECTEURS_COLOR[s]?.txt || "#7c3aed";
                return <button key={s} onClick={() => setSecteur(s)} style={btnStyle(secteur===s, col)}>{s}</button>;
              })}
              <span style={{ fontSize:11, color:"#48465e", alignSelf:"center", marginLeft:4 }}>→ {liste.length} résultat{liste.length>1?"s":""}</span>
            </div>

            {/* Timeline */}
            <div className="fiu" style={{ animationDelay:"0.28s" }}>
              {liste.length === 0 ? (
                <p style={{ color:"#5a587a", fontSize:14, padding:"20px 0" }}>Aucun incident pour ces filtres.</p>
              ) : (
                liste.map((e,i) => <CarteFuite key={e.id} e={e} i={i} isLast={i===liste.length-1} />)
              )}
            </div>

            {/* Note bas de page */}
            <div style={{ marginTop:32, padding:"13px 17px", background:"rgba(255,255,255,0.02)", borderRadius:10, border:"1px solid rgba(255,255,255,0.05)", fontSize:12, color:"#5a587a", lineHeight:1.7 }}>
              {/* ✏️ MODIFIE ICI — Ajoute ta conclusion personnelle ou une analyse */}
              <strong style={{ color:"#7c7a9a" }}>Sources &amp; méthode :</strong> Tous les incidents sont issus de sources publiques vérifiées :
              communiqués officiels (CNIL, ANSSI, Cybermalveillance.gouv.fr), presse spécialisée (FrenchBreaches.com, Numerama, 01net, Clubic, Korben.info, jedha.co)
              et publications de chercheurs indépendants. Cette veille s'inscrit dans ma formation BTS SIO SISR et vise à analyser
              les enjeux de la cybersécurité et de la protection des données personnelles en France.
            </div>
          </section>
        )}

        {/* ══ CONTACT ══ */}
        {sec === "contact" && (
          <section style={{ maxWidth:720 }}>

            {/* En-tête */}
            <div className="fiu" style={{ marginBottom:40 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
                <span style={{
                  display:"inline-flex", alignItems:"center", gap:7,
                  padding:"5px 14px", borderRadius:999, fontSize:12, fontWeight:600,
                  background:"rgba(52,211,153,0.1)", color:"#34d399",
                  border:"1px solid rgba(52,211,153,0.25)",
                }}>
                  <span style={{
                    width:7, height:7, borderRadius:"50%", background:"#34d399",
                    boxShadow:"0 0 6px #34d39980",
                    animation:"blink 2s ease-in-out infinite",
                  }} />
                  Disponible —  Alternance 2027
                </span>
              </div>
              <h2 className="fiu" style={{ fontSize:28, fontWeight:800, marginBottom:8, color:"#ede9f8" }}>
                Travaillons <span style={{ color:"#7c3aed" }}>ensemble</span>
              </h2>
              <p style={{ fontSize:14, color:"#7c7a9a", lineHeight:1.75, maxWidth:520 }}>
                {/* ✏️ MODIFIE ICI — Ton message d'accroche */}
                Une question sur mes projets, une opportunité professionnelle ou une proposition de collaboration ?
                N'hésitez pas, je réponds généralement sous 24h.
              </p>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:20 }}>

              {/* Carte Email */}
              <a href={`mailto:${PROFIL.email}`} className="fiu contact-card" style={{
                display:"flex", flexDirection:"column", gap:10,
                padding:"20px 22px", borderRadius:14,
                background:"#1e1b2e", border:"1px solid rgba(255,255,255,0.07)",
                textDecoration:"none", transition:"all 0.22s",
                animationDelay:"0.05s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(124,58,237,0.4)"; e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow="0 8px 28px rgba(124,58,237,0.12)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.07)"; e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}
              >
                <div style={{
                  width:40, height:40, borderRadius:10,
                  background:"rgba(124,58,237,0.15)", border:"1px solid rgba(124,58,237,0.25)",
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:18,
                }}>✉️</div>
                <div>
                  <p style={{ margin:0, fontSize:11, color:"#5a587a", textTransform:"uppercase", letterSpacing:"0.1em", fontWeight:700, marginBottom:4 }}>Email</p>
                  <p style={{ margin:0, fontSize:13, color:"#a78bfa", fontWeight:500 }}>{PROFIL.email}</p>
                </div>
              </a>

              {/* Carte LinkedIn */}
              <a href={PROFIL.linkedin} target="_blank" rel="noreferrer" className="fiu contact-card" style={{
                display:"flex", flexDirection:"column", gap:10,
                padding:"20px 22px", borderRadius:14,
                background:"#1e1b2e", border:"1px solid rgba(255,255,255,0.07)",
                textDecoration:"none", transition:"all 0.22s",
                animationDelay:"0.1s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(10,102,194,0.4)"; e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow="0 8px 28px rgba(10,102,194,0.12)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.07)"; e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}
              >
                <div style={{
                  width:40, height:40, borderRadius:10,
                  background:"rgba(10,102,194,0.15)", border:"1px solid rgba(10,102,194,0.25)",
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:18,
                }}>💼</div>
                <div>
                  <p style={{ margin:0, fontSize:11, color:"#5a587a", textTransform:"uppercase", letterSpacing:"0.1em", fontWeight:700, marginBottom:4 }}>LinkedIn</p>
                  <p style={{ margin:0, fontSize:13, color:"#38bdf8", fontWeight:500 }}>linkedin.com/in/…</p>
                </div>
              </a>

              {/* Carte GitHub */}
              <a href={PROFIL.github} target="_blank" rel="noreferrer" className="fiu contact-card" style={{
                display:"flex", flexDirection:"column", gap:10,
                padding:"20px 22px", borderRadius:14,
                background:"#1e1b2e", border:"1px solid rgba(255,255,255,0.07)",
                textDecoration:"none", transition:"all 0.22s",
                animationDelay:"0.15s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.2)"; e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow="0 8px 28px rgba(255,255,255,0.05)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.07)"; e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}
              >
                <div style={{
                  width:40, height:40, borderRadius:10,
                  background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.12)",
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:18,
                }}>🐙</div>
                <div>
                  <p style={{ margin:0, fontSize:11, color:"#5a587a", textTransform:"uppercase", letterSpacing:"0.1em", fontWeight:700, marginBottom:4 }}>GitHub</p>
                  <p style={{ margin:0, fontSize:13, color:"#ede9f8", fontWeight:500 }}>github.com/lucasarnoldrabelais</p>
                </div>
              </a>

              {/* Carte Root-Me */}
              <a href={PROFIL.rootme} target="_blank" rel="noreferrer" className="fiu contact-card" style={{
                display:"flex", flexDirection:"column", gap:10,
                padding:"20px 22px", borderRadius:14,
                background:"#1e1b2e", border:"1px solid rgba(255,255,255,0.07)",
                textDecoration:"none", transition:"all 0.22s",
                animationDelay:"0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(239,68,68,0.35)"; e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow="0 8px 28px rgba(239,68,68,0.1)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.07)"; e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}
              >
                <div style={{
                  width:40, height:40, borderRadius:10,
                  background:"rgba(239,68,68,0.12)", border:"1px solid rgba(239,68,68,0.22)",
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:18,
                }}>🔐</div>
                <div>
                  <p style={{ margin:0, fontSize:11, color:"#5a587a", textTransform:"uppercase", letterSpacing:"0.1em", fontWeight:700, marginBottom:4 }}>Root-Me</p>
                  <p style={{ margin:0, fontSize:13, color:"#f87171", fontWeight:500 }}>root-me.org/DuplexG4ng</p>
                </div>
              </a>
            </div>

            {/* Bloc localisation + disponibilité */}
            <div className="fiu" style={{
              display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:20,
              animationDelay:"0.25s",
            }}>
              <div style={{
                padding:"14px 18px", borderRadius:12,
                background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)",
                display:"flex", alignItems:"center", gap:12,
              }}>
                <span style={{ fontSize:22 }}>📍</span>
                <div>
                  <p style={{ margin:0, fontSize:11, color:"#5a587a", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.08em" }}>Localisation</p>
                  <p style={{ margin:0, fontSize:13, color:"#a09ec0" }}>Saint-Brieuc · Côtes d'Armor (22)</p>
                </div>
              </div>
              <div style={{
                padding:"14px 18px", borderRadius:12,
                background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)",
                display:"flex", alignItems:"center", gap:12,
              }}>
                <span style={{ fontSize:22 }}>🎓</span>
                <div>
                  <p style={{ margin:0, fontSize:11, color:"#5a587a", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.08em" }}>Formation</p>
                  <p style={{ margin:0, fontSize:13, color:"#a09ec0" }}>BTS SIO SISR · 2e année · 2026</p>
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="fiu" style={{
              padding:"22px 24px", borderRadius:14,
              background:"linear-gradient(135deg, rgba(124,58,237,0.08) 0%, rgba(167,139,250,0.04) 100%)",
              border:"1px solid rgba(124,58,237,0.2)",
              animationDelay:"0.3s",
            }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
                <span style={{ fontSize:16 }}>💬</span>
                <span style={{ fontSize:13, fontWeight:700, color:"#a78bfa" }}>Message</span>
              </div>
              <p style={{ margin:0, fontSize:14, color:"#a09ec0", lineHeight:1.8 }}>
                {/* ✏️ MODIFIE ICI — Personnalise ton message */}
                Je suis actuellement en 2e année de BTS SIO option SISR et je recherche une opportunité
                de stage ou d'alternance dans le domaine des réseaux et de la cybersécurité.
                N'hésitez pas à me contacter, je serai ravi d'échanger avec vous.
              </p>
              <div style={{ marginTop:16 }}>
                <a href={`mailto:${PROFIL.email}`} style={{
                  display:"inline-flex", alignItems:"center", gap:8,
                  padding:"10px 20px", borderRadius:8, fontSize:13, fontWeight:600,
                  background:"#7c3aed", color:"#fff", textDecoration:"none",
                  transition:"all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background="#6d28d9"; e.currentTarget.style.transform="translateY(-2px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background="#7c3aed"; e.currentTarget.style.transform="none"; }}
                >
                  ✉️ M'envoyer un email
                </a>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer style={{ textAlign:"center", padding:"20px", borderTop:"1px solid rgba(255,255,255,0.05)", color:"#48465e", fontSize:12 }}>
        © {new Date().getFullYear()} {PROFIL.prenom} {PROFIL.nom} · Portfolio BTS SIO SISR
      </footer>
    </>
  );
}
