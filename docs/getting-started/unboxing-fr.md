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

Votre Smoothieboard est livrée avec une carte Micro SD insérée dans le port Micro SD, et avec le micrologiciel déjà installé. Un fichier de configuration basique y est installé : il n'est pas nécessaire de préparer la carte SD avant de connecter la Smoothieboard à votre ordinateur pour pouvoir l'utiliser. Laissez la [carte SD](/sd-card) dans la carte. Si vous ne savez pas quel modèle vous avez, comparez le vôtre aux photos de la [Smoothieboard V1](/smoothieboard-v1) et de la [Smoothieboard V2 Prime](/smoothieboard-v2-prime). 

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Vous avez une **Smoothieboard V1** si votre carte porte un connecteur USB-B carré et mesure environ 129mm × 105mm.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Vous avez une **Smoothieboard V2** si votre carte mesure environ 140-150mm × 120-130mm, possède plusieurs connecteurs d'expansion Gadgeteer, et porte un connecteur Ethernet.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}


Avant de connecter votre carte, il est préférable de jeter un œil à notre liste de [Logiciels](/software) et d'installer un programme "hôte" pour communiquer avec la smoothie, par exemple [Pronterface](/pronterface).

## Connexion via USB

Vous pouvez commencer par vous familiariser avec la Smoothieboard en la connectant à votre ordinateur.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Connectez un câble [USB-B](https://fr.wikipedia.org/wiki/Universal_Serial_Bus) (connecteur carré) au port USB de la carte et de votre ordinateur. Une fois la connexion effectuée, votre ordinateur reconnaîtra la Smoothieboard en tant que [périphérique de stockage USB](https://fr.wikipedia.org/wiki/USB_Mass_Storage) (comme un lecteur de clé USB ou de carte SD) et affichera les fichiers présents sur la carte SD.

Des pilotes (drivers) sont nécessaires sous Windows 7 et 8, alors que Linux et Mac OS X peuvent supporter directement le périphérique. Si vous n'arrivez pas à ouvrir le port série, [cliquez ici pour accéder aux pilotes](/windows-drivers).

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Sur Prime, connectez un câble USB-C qui permet de transférer des données au port USB de la carte et de votre ordinateur. Votre ordinateur reconnaîtra la carte en tant que périphérique de stockage USB et affichera les fichiers présents sur la carte SD. Les pilotes ne sont généralement pas nécessaires sous Linux, Mac OS X ou Windows récent. Si la carte SD n'apparaît pas comme un disque amovible, voyez comment [activer le stockage USB](/usb). Si votre variante de V2 a un autre connecteur USB (Type-B ou Micro USB), consultez la documentation de votre Smoothieboard V2 pour connaître le type exact de câble.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

{::nomarkdown}
<a href="/images/smoothie-config-screencap.png">
  <img src="/images/smoothie-config-screencap.png" alt="Carte SD - Fichiers sur votre carte SD" style="width: 320px; height: auto; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

Vous pouvez ajouter, copier, éditer ou supprimer n'importe quel fichier de la carte. Un fichier de configuration est déjà présent. Il s'appelle `config` (V1, tous les réglages en texte brut) ou `config.ini` (V2, sections de type INI). Il est lu au démarrage ou à la réinitialisation de la carte.

Pour éditer la [configuration](/configuring-smoothie), ouvrez ce fichier dans un [éditeur de texte](https://wiki.gnome.org/Apps/Gedit). Vous trouverez des exemples et la marche à suivre dans [Configurer Smoothie](/configuring-smoothie). Enregistrez le fichier, éjectez le disque, puis redémarrez la carte pour qu'elle lise les nouveaux réglages. Inutile de recompiler ou de flasher la carte : c'est un des grands avantages de Smoothieware.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Pour V1, le fichier est nommé « config » et contient toutes les options de configuration.

**Format V1 (exemple) :**

```
alpha_steps_per_mm 100
alpha_max_rate 30000
acceleration 1000
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Pour V2, le fichier est nommé « config.txt » ou « config.ini » et utilise un format de sections INI.

**Format V2 (exemple) :**

```ini
[actuator]
alpha.steps_per_mm = 100
alpha.max_rate = 30000

[motion control]
default_acceleration = 1000
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Pour en savoir plus sur la configuration de votre Smoothieboard, voir [Configurer la Smoothieboard](/configuring-smoothie).

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  La carte SD peut également être utilisée pour installer une version plus récente du firmware (micrologiciel), voir <a href="/getting-smoothie">où trouver le fichier binaire</a> et <a href="/flashing-smoothie-firmware">comment le remplacer via une carte SD</a>.
</sl-alert>
{:/nomarkdown}

La carte ne sert cependant pas qu'à stocker des données. Elle possède également une interface série [USB CDC](http://en.wikipedia.org/wiki/USB_communications_device_class), qui sert à envoyer des commandes ou du G-code et à lire les réponses. (Il existe une interface DFU pour mettre à jour les firmwares, mais elle est surtout destinée aux développeurs.) Cette interface est aussi utilisée par des programmes hôte comme [Pronterface](/pronterface) pour vous permettre d'interagir avec votre machine. Elle sert aussi à ranger et lire des fichiers en format [G-Code](https://fr.wikipedia.org/wiki/Programmation_de_commande_num%C3%A9rique) : copiez-les sur la carte SD et [lancez-les depuis la carte](/player) (voir Lecteur). Si vous connaissez déjà ces programmes, essayez de vous connecter dès à présent et vous recevrez une réponse de la carte. Dans le cas contraire, l'explication se trouve un peu plus loin dans le guide.

## Connexion réseau

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/recovered/network.switches.jpg">
  <img src="https://assets.smoothieware.org/images/recovered/network.switches.jpg" alt="Réseau - J'espère que vous avez moins de câbles..." style="width: 320px; height: auto; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

À part le port USB, l'autre interface de communication principale présente sur la Smoothieboard est le port Ethernet, qui permet de connecter la carte au réseau ethernet local et d'interagir avec elle par TCP/IP. Vous trouverez le même type de technologie, par exemple, sur une imprimante 2D connectée en réseau.

Sur V1, les cartes 4X et 5X acceptent une connexion Ethernet. Il faut parfois monter une prise RJ45 avec transformateurs sur les premières cartes. Sur Prime, branchez le câble réseau sur la prise RJ45 de la carte (c'est la méthode recommandée pour communiquer avec la V2). Par défaut, le réseau est désactivé, mais il est très simple à activer et à configurer.

Une fois le [réseau configuré](/network), vous pouvez accéder à une interface web hébergée par la carte et contrôler l'appareil via votre navigateur. Vous pouvez aussi connecter en réseau des logiciels capables de le supporter (comme [Pronterface](/pronterface) et [Visicut](https://visicut.org/)) à votre Smoothieboard. Retrouvez toutes les informations dans [Interface réseau](/network).

## Mettre à jour le micrologiciel

Maintenant que vous avez votre carte, la meilleure chose à faire est d'installer la version mise à jour du micrologiciel : c'est très utile si vous demandez de l'aide, car la communauté suppose que vous avez la dernière version.

Sur V1, téléchargez le dernier fichier `firmware.bin`, copiez-le sur la carte SD, puis relancez la carte (bouton Reset ou débranchez-rebranchez l'alimentation). Sur V2, c'est le fichier `flashme.bin`. Le nouveau micrologiciel s'installe alors (les LEDs de la carte clignotent de manière différente).

Avant de changer de version, faites une copie du fichier de configuration. Suivez le [guide de mise à jour](/flashing-smoothie-firmware) pour choisir le fichier adapté à votre carte, l'installer et vérifier la version qui tourne après le redémarrage.
