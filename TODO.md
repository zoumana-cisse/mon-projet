# TODO - Analyse et correction des problèmes de connexion vendeurs et acheteurs

## Étapes à réaliser

- [ ] Analyser en profondeur le flux d'authentification backend (authController, middleware auth, gestion des rôles)
- [ ] Vérifier la gestion des rôles vendeur et acheteur dans les modèles et contrôleurs
- [ ] Examiner le frontend : composants d'authentification, gestion du token, protection des routes
- [ ] Tester les scénarios de connexion pour vendeurs et acheteurs
- [ ] Identifier et corriger les erreurs ou incohérences dans le flux d'authentification
- [ ] Vérifier les logs d'erreur côté backend et frontend lors des tentatives de connexion
- [ ] Effectuer des tests complets (frontend et backend) pour valider les corrections

## Notes

- Prioriser la sécurité et la gestion correcte des rôles
- S'assurer que les tokens JWT sont bien générés, stockés et validés
- Vérifier les middlewares d'authentification et d'autorisation
