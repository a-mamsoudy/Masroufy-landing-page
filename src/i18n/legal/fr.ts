import { contactEmail } from "@/lib/site";
import type { Legal } from "./en";

export const fr: Legal = {
  updatedLabel: "Dernière mise à jour",
  updated: "9 décembre 2026",
  back: "Retour à Masroufy",
  privacy: {
    title: "Politique de confidentialité",
    intro:
      "Cette politique explique quelles données personnelles Masroufy collecte quand vous utilisez l’application Masroufy et le site masroufy.tn, pourquoi nous les utilisons, qui les voit et les choix dont vous disposez. Nous respectons la loi tunisienne sur la protection des données personnelles (loi organique n° 2004-63) et accordons à chaque utilisateur les droits du RGPD européen.",
    sections: [
      {
        heading: "Qui sommes-nous",
        body: [
          `Masroufy (« nous ») gère l’application Masroufy et le site masroufy.tn. Pour toute question sur vos données, écrivez à ${contactEmail}.`,
        ],
      },
      {
        heading: "Ce que nous collectons",
        body: [
          [
            "Votre compte : nom complet, adresse e-mail, numéro de téléphone et mot de passe. Le mot de passe est conservé uniquement sous une forme brouillée que personne ne peut lire. Si vous continuez avec Google, Google nous transmet votre nom et votre adresse e-mail.",
            "Votre budget : vos revenus, les réponses sur votre profil et votre mode de vie, vos charges fixes, dépenses, catégories, limites hebdomadaires, objectifs et soldes d’épargne. Vous saisissez tout cela vous-même : Masroufy ne se connecte jamais à votre compte bancaire.",
            "Les tickets que vous scannez : la photo et ce qui y est lu, comme le lieu, la date et le montant.",
            "Récompenses et offres : vos pièces, check-ins, les offres que vous utilisez et les réservations que vous faites chez nos partenaires.",
            "Ordres de virement d’épargne (Épargne) : si vous demandez à Masroufy de préparer un ordre de virement pour votre banque, les deux banques et numéros de compte (RIB), le nom et le numéro de carte d’identité (CIN) du titulaire, votre numéro de téléphone et votre signature. Ils ne sont enregistrés qu’après votre accord et votre confirmation avec le code que nous vous envoyons par e-mail.",
            "Votre position : uniquement si vous l’autorisez, pour afficher les lieux et offres près de vous. Nous l’utilisons pour cette recherche et ne gardons aucun historique de vos déplacements.",
            "Votre appareil : un jeton de notification si vous autorisez les notifications et, si « Statistiques d’usage anonymes » est activé, les fonctionnalités utilisées, jamais vos montants.",
            "Demandes des commerces : quand un commerçant demande notre grille tarifaire ou une démo sur masroufy.tn, le nom, les informations sur le commerce, l’adresse e-mail et le numéro de téléphone saisis dans le formulaire.",
          ],
          "Le site masroufy.tn n’utilise ni cookies, ni publicité, ni outils de suivi. Son hébergeur conserve les journaux techniques habituels (comme l’adresse IP et les pages demandées) pour la sécurité.",
        ],
      },
      {
        heading: "Pourquoi nous les utilisons",
        body: [
          [
            "Pour faire fonctionner votre plan : estimer vos factures, répartir ce qui reste sur les semaines et afficher ce que vous pouvez encore dépenser.",
            "Pour protéger votre compte : codes de connexion, limites sur les tentatives répétées et détection des abus.",
            "Pour vérifier les tickets avant d’attribuer des pièces. Les photos sont lues automatiquement et, si besoin, vérifiées par l’équipe Masroufy, uniquement pour contrôler ce ticket.",
            "Pour gérer les récompenses, offres et réservations avec les lieux partenaires.",
            "Pour préparer votre ordre de virement d’épargne et vous l’envoyer en PDF.",
            "Pour envoyer les rappels et notifications que vous avez activés, et les e-mails de service comme les codes de connexion.",
            "Pour vous faire des suggestions personnalisées dans le conseiller d’épargne, uniquement si « Suggestions personnalisées » est activé.",
            "Pour améliorer Masroufy, à partir de statistiques anonymes.",
            "Pour répondre aux commerces et leur envoyer nos offres.",
          ],
          "Nous ne vendons jamais vos données personnelles et ne vous montrons jamais de publicité d’autres entreprises.",
        ],
      },
      {
        heading: "Qui les voit",
        body: [
          [
            "Les lieux partenaires : quand vous réservez, le lieu voit votre nom et votre numéro de téléphone, pour cette réservation uniquement. Quand le personnel scanne une de vos offres, il voit votre prénom seulement si vous l’avez accepté ; sinon, il voit un numéro.",
            "Votre banque : uniquement via l’ordre signé que vous choisissez de lui remettre.",
            "Les services qui font fonctionner Masroufy pour nous : Supabase (base de données et stockage de fichiers), OVH (hébergement de masroufy.tn et de nos e-mails), Google (connexion avec Google) et Expo (envoi des notifications). Ils ne peuvent utiliser les données que pour nous fournir leur service. Quand le VIP deviendra payant, nous ajouterons le prestataire de paiement à cette liste.",
            "Les autorités, quand la loi l’exige.",
          ],
          "Certains de ces services conservent des données sur des serveurs situés hors de Tunisie. Nous ne travaillons qu’avec des prestataires qui les protègent à un niveau comparable à celui des lois tunisienne et européenne.",
        ],
      },
      {
        heading: "Combien de temps nous les gardons",
        body: [
          "Nous gardons vos données tant que votre compte existe. Quand vous supprimez votre compte, votre nom, votre adresse e-mail, votre numéro de téléphone, vos coordonnées bancaires, votre signature et vos photos sont effacés et vous ne pouvez plus vous connecter. Ce que vous avez enregistré n’est conservé que sous forme de statistiques anonymes, sans rien qui vous identifie. Les demandes des commerces sont gardées tant que nous sommes en contact avec le commerce, et supprimées à sa demande.",
        ],
      },
      {
        heading: "Vos droits",
        body: [
          [
            "Consulter et récupérer vos données : Réglages → Données & confidentialité → Exporter vos données.",
            "Les corriger : modifiez-les dans l’application à tout moment, ou demandez-le-nous.",
            "Les supprimer : Réglages → Données & confidentialité → Supprimer le compte.",
            "Changer d’avis : désactivez les statistiques, les suggestions personnalisées ou l’affichage de votre prénom aux commerces dans Réglages → Données & confidentialité.",
            "Vous opposer à une utilisation de vos données ou nous demander de la limiter.",
          ],
          `Écrivez à ${contactEmail} pour tout ce que l’application ne fait pas pour vous. Nous répondons sous un mois. Vous pouvez aussi saisir l’autorité tunisienne de protection des données, l’INPDP (Instance Nationale de Protection des Données Personnelles).`,
        ],
      },
      {
        heading: "Sécurité",
        body: [
          "Toutes les connexions sont chiffrées (HTTPS). Les mots de passe ne sont jamais conservés sous une forme lisible, les actions sensibles sont confirmées par un code envoyé par e-mail, et seuls les membres de l’équipe qui en ont besoin peuvent voir vos données, avec une connexion en deux étapes. Aucun système n’est parfait : si une fuite touche vos données, nous vous en informerons, ainsi que l’INPDP.",
        ],
      },
      {
        heading: "Mineurs",
        body: ["Masroufy est conçu pour les adultes. Si vous avez moins de 18 ans, utilisez-le uniquement avec l’accord d’un parent ou tuteur."],
      },
      {
        heading: "Modifications de cette politique",
        body: [
          "Quand nous modifions cette politique, nous mettons à jour la date en haut de la page. Si le changement est important, nous vous prévenons dans l’application ou par e-mail avant qu’il ne s’applique.",
        ],
      },
      {
        heading: "Contact",
        body: [`Masroufy · ${contactEmail}`],
      },
    ],
  },
  terms: {
    title: "Conditions d’utilisation",
    intro:
      "Ces conditions forment l’accord entre vous et Masroufy quand vous utilisez l’application Masroufy et le site masroufy.tn. En créant un compte, vous les acceptez. Lisez-les avec notre politique de confidentialité.",
    sections: [
      {
        heading: "Ce que fait Masroufy",
        body: [
          "Masroufy vous aide à planifier vos dépenses. Il transforme votre revenu mensuel en plan hebdomadaire, estime vos factures fixes à partir des prix tunisiens, affiche ce que vous pouvez encore dépenser, et propose des outils d’épargne (Épargne), des récompenses et des offres de lieux partenaires.",
        ],
      },
      {
        heading: "Pas un conseil financier",
        body: [
          "Les estimations, limites et suggestions de Masroufy sont des repères, basés sur ce que vous saisissez et sur des prix moyens. Elles ne constituent pas un conseil financier, fiscal ou en investissement, et vous restez responsable de vos décisions. Masroufy n’est pas une banque : il ne détient ni ne déplace jamais votre argent.",
        ],
      },
      {
        heading: "Votre compte",
        body: [
          [
            "Donnez des informations exactes et tenez-les à jour.",
            "Gardez pour vous votre mot de passe et vos codes de connexion. Ce qui est fait avec votre compte relève de votre responsabilité.",
            "Un compte par personne. Si vous avez moins de 18 ans, il vous faut l’accord d’un parent ou tuteur.",
          ],
        ],
      },
      {
        heading: "Gratuit et VIP",
        body: [
          "L’offre gratuite reste gratuite. Masroufy VIP ajoute les outils Épargne et d’autres avantages, au prix affiché dans l’application et sur masroufy.tn avant votre abonnement. Pendant le lancement, le VIP est ouvert à tous les membres sans rien payer. Nous vous préviendrons avant que le VIP devienne payant, et vous ne serez jamais facturé sans avoir choisi de vous abonner.",
          "Un abonnement payant se renouvelle à la fin de chaque période, sauf si vous l’annulez avant. Si vous annulez, vous gardez le VIP jusqu’à la fin de la période déjà payée. Les périodes payées ne sont pas remboursées, sauf lorsque la loi l’exige.",
        ],
      },
      {
        heading: "Pièces, récompenses et offres",
        body: [
          [
            "Les pièces n’ont aucune valeur monétaire. Elles ne peuvent être ni vendues, ni transférées, ni échangées contre de l’argent, et les façons de les gagner et de les utiliser peuvent évoluer.",
            "Les offres viennent des lieux partenaires, à leurs conditions. Chacune s’utilise une fois, pendant la durée indiquée. Le partenaire est responsable de ses produits et services.",
            "Si vous réservez, venez ou annulez dans l’application, pour que le lieu puisse donner la table à quelqu’un d’autre.",
            "Ne scannez que vos propres tickets, authentiques. Les faux tickets, les comptes multiples ou toute autre manœuvre pour obtenir des pièces ou des offres entraînent l’annulation des pièces et la suspension du compte.",
          ],
        ],
      },
      {
        heading: "Ordres de virement d’épargne",
        body: [
          "Masroufy prépare un ordre de virement à partir des informations que vous donnez et de votre signature, confirmée par un code envoyé par e-mail. C’est votre banque qui accepte et exécute l’ordre. Vérifiez les informations avant de signer. Masroufy n’est pas responsable du refus d’un ordre par une banque, de ses frais ni de ses délais.",
        ],
      },
      {
        heading: "Utiliser Masroufy loyalement",
        body: [
          "N’utilisez pas Masroufy à des fins illégales, n’essayez pas d’accéder à d’autres comptes ou à nos systèmes, ne copiez pas l’application ou ses données de façon automatisée, et ne la perturbez pas pour les autres.",
        ],
      },
      {
        heading: "Notre contenu et le vôtre",
        body: [
          "L’application, le site, le nom, le logo et les visuels de Masroufy appartiennent à Masroufy. Vous ne pouvez les utiliser que pour vous servir de Masroufy pour vous-même. Les données que vous saisissez restent les vôtres : voir la politique de confidentialité.",
        ],
      },
      {
        heading: "Évolutions et disponibilité",
        body: [
          "Nous améliorons Masroufy en continu : des fonctionnalités peuvent changer, être ajoutées ou retirées. L’application peut parfois être indisponible, par exemple pendant une maintenance. Nous faisons de notre mieux pour vous prévenir à l’avance.",
        ],
      },
      {
        heading: "Responsabilité",
        body: [
          "Masroufy est fourni tel quel. Dans la mesure permise par la loi, nous ne sommes pas responsables des pertes indirectes, ni des décisions que vous prenez sur la base des estimations et suggestions. Rien dans ces conditions ne limite une responsabilité que la loi ne nous permet pas de limiter.",
        ],
      },
      {
        heading: "Fin de l’utilisation",
        body: [
          "Vous pouvez supprimer votre compte à tout moment dans Réglages → Données & confidentialité. Nous pouvons suspendre ou fermer un compte qui ne respecte pas ces conditions, en vous en donnant la raison quand c’est possible.",
        ],
      },
      {
        heading: "Commerces",
        body: [
          "Ces conditions concernent les personnes qui utilisent l’application. Un lieu ou une marque qui s’abonne à Masroufy pour ses offres le fait dans le cadre d’un accord distinct.",
        ],
      },
      {
        heading: "Modifications de ces conditions",
        body: [
          "Quand nous modifions ces conditions, nous mettons à jour la date en haut de la page. Si le changement est important, nous vous prévenons dans l’application ou par e-mail avant qu’il ne s’applique. Continuer à utiliser Masroufy ensuite vaut acceptation des nouvelles conditions.",
        ],
      },
      {
        heading: "Droit applicable et litiges",
        body: [
          `Ces conditions sont soumises au droit tunisien. En cas de désaccord, écrivez d’abord à ${contactEmail} : nous chercherons une solution ensemble. À défaut, les tribunaux tunisiens seront compétents.`,
        ],
      },
      {
        heading: "Contact",
        body: [`Masroufy · ${contactEmail}`],
      },
    ],
  },
};
