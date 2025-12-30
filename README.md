# Projet Gestion des Personnes – Frontend

## Description du projet
Ce projet consiste en le **développement du frontend d’une application de gestion des personnes**, qui interagit avec un backend RESTful développé en JEE/JAX-RS avec JPA/Hibernate.  
L’objectif est de permettre à l’utilisateur de **consulter, ajouter, modifier, supprimer et rechercher des personnes** via une interface web simple et intuitive.


## Fonctionnalités principales

1. **Liste des personnes** :  
   - Affichage dynamique de toutes les personnes récupérées depuis le backend.
   - Tableau avec ID, nom, email et actions (Modifier/Supprimer).

2. **Ajouter une personne** :  
   - Formulaire avec validation des champs (nom obligatoire, email valide).
   - Envoi des données au backend via POST.

3. **Modifier une personne** :  
   - Modal pré-rempli avec les informations existantes.
   - Mise à jour via PUT.

4. **Supprimer une personne** :  
   - Bouton de suppression avec confirmation.
   - Suppression via DELETE.

5. **Recherche** :  
   - Recherche dynamique par ID ou par nom.
   - Filtrage côté frontend.

6. **Thème clair / sombre** :  
   - Bouton pour changer le thème de la page.
   - Style moderne et notifications toast pour les actions.

---

## Technologies utilisées

- **Frontend** : HTML5, CSS3, JavaScript  
- **Backend** : Java JEE, JAX-RS, JPA/Hibernate  
- **Base de données** : MySQL  
- **Serveur** : Apache Tomcat  
- **Bibliothèques / outils** : Fetch API, Jackson pour JSON  

---

## Structure du projet

```

projet_personne/
│
├─ src/main/java/com/personne/
│   ├─ model/Person.java
│   ├─ dao/PersonDAO.java
│   ├─ service/PersonService.java
│   └─ router/PersonRouter.java
│
├─ WebContent/
│   ├─ index.html
│   ├─ style.css
│   └─ script.js
│
├─ META-INF/persistence.xml
├─ WEB-INF/web.xml
└─ pom.xml

```

## Instructions pour exécuter le projet

1. **Base de données** :  
   - Créez une base MySQL nommée `person`.
   - Configurez l’utilisateur et le mot de passe dans `persistence.xml`.

2. **Backend** :  
   - Importez le projet dans un IDE Java (Eclipse, IntelliJ, NetBeans).  
   - Compilez et déployez sur **Apache Tomcat**.  
   - Vérifiez que les endpoints REST fonctionnent via `http://localhost:8089/projet_personne/api/persons`.

3. **Frontend** :  
   - Ouvrez `index.html` dans un navigateur.
   - Toutes les actions (CRUD, recherche, thème) communiquent avec le backend.

---

## Démonstration

1. **Afficher toutes les personnes** → table dynamique.
2. **Ajouter** → formulaire avec validation + toast.
3. **Modifier** → modal pré-rempli + mise à jour.
4. **Supprimer** → confirmation + mise à jour.
5. **Recherche** → filtre par ID ou nom.
6. **Thème** → bouton pour basculer clair/sombre.

---

## Lien GitHub
[Ajouter ici le lien vers votre dépôt GitHub]

---

## Auteur
- Étudiant : Salsabil Mhadhbi /Loujain Achouri  
- Groupe :       TD2/TP3     /TD2-TP4  

