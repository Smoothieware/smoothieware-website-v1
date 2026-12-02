---
title: "Unboxing (français)"
permalink: /unboxing-fr
---

{::nomarkdown}
<span id="déballage"></span>
{:/nomarkdown}

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/recovered/usb-cable.png">
  <img src="https://assets.smoothieware.org/images/recovered/usb-cable.png" alt="Connecteurs USB" style="width: 320px; height: auto; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

La Smoothieboard est livrée avec le micrologiciel et un fichier de configuration. Laissez la [carte SD](/sd-card) dans la carte. Si vous ne savez pas quel modèle vous avez, comparez le vôtre aux photos de la [Smoothieboard V1](/smoothieboard-v1) et de la [Smoothieboard V2 Prime](/smoothieboard-v2-prime).

Pour envoyer des commandes depuis votre ordinateur, choisissez un [logiciel hôte](/software), par exemple [Pronterface](/pronterface).

## Connexion via USB

Vous pouvez commencer par vous familiariser avec la Smoothieboard en la connectant à votre ordinateur.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Reliez la carte à votre ordinateur avec un câble USB-B (le connecteur carré). La carte SD apparaît comme un disque amovible. Sous Windows 7 ou 8, installez les [pilotes](/windows-drivers) si vous n'arrivez pas à ouvrir le port série.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Sur Prime, utilisez un câble USB-C qui permet de transférer des données. Si la carte SD n'apparaît pas comme un disque amovible, voyez comment [activer le stockage USB](/usb).

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

{::nomarkdown}
<a href="/images/smoothie-config-screencap.png">
  <img src="/images/smoothie-config-screencap.png" alt="Carte SD - Fichiers sur votre carte SD" style="width: 320px; height: auto; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

Ouvrez le fichier de configuration avec un éditeur de texte. Il s'appelle `config` ou `config.txt` sur V1 et `config.ini` sur V2. Vous trouverez des exemples et la marche à suivre dans [Configurer Smoothie](/configuring-smoothie). Enregistrez le fichier, éjectez le disque, puis redémarrez la carte pour qu'elle lise les nouveaux réglages.

Le port série sert à envoyer des commandes ou du G-code et à lire les réponses. Vous pouvez aussi copier des fichiers G-code sur la carte SD et [les lancer depuis la carte](/player).

## Connexion réseau

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/recovered/network.switches.jpg">
  <img src="https://assets.smoothieware.org/images/recovered/network.switches.jpg" alt="Réseau - J'espère que vous avez moins de câbles..." style="width: 320px; height: auto; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

Sur V1, les cartes 4X et 5X acceptent une connexion Ethernet. Il faut parfois monter une prise RJ45 avec transformateurs sur les premières cartes. Sur Prime, branchez le câble réseau sur la prise RJ45 de la carte.

Une fois le [réseau configuré](/network), ouvrez l'interface web de Smoothie dans votre navigateur ou connectez-vous avec un logiciel hôte qui sait utiliser le réseau.

## Mettre à jour le micrologiciel

Avant de changer de version, faites une copie du fichier de configuration. Suivez le [guide de mise à jour](/flashing-smoothie-firmware) pour choisir le fichier adapté à votre carte, l'installer et vérifier la version qui tourne après le redémarrage.
