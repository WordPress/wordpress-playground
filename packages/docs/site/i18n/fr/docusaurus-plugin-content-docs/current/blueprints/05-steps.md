---
title: Étapes de Blueprint
sidebar_position: 3
slug: /blueprints/steps
description: La référence principale de l’API pour la propriété steps. Découvrez tous les types d’étapes utilisables dans un Blueprint.
---

<!-- title: Blueprint steps -->

<!-- # Steps -->

# Étapes

<!-- The `steps` property of a Blueprint is an array of steps to run. For example this Blueprint logs the user in as an admin: -->

La propriété `steps` d’un Blueprint est un tableau d’étapes à exécuter. Par exemple, ce Blueprint connecte l’utilisateur en tant qu’administrateur :

import BlueprintExample from '@site/src/components/Blueprints/BlueprintExample.mdx';

<BlueprintExample blueprint={{
	"steps": [
		{
			"step": "login",
			"username": "admin",
			"password": "password"
		}
	]
}} />

<!-- Each step is an object that contains a `step` property that specifies the type of step to run. The rest of the properties depend on the type of step. Learn and try each step type below. -->

Chaque étape est un objet contenant une propriété `step` qui indique le type d’étape à exécuter. Les autres propriétés dépendent du type d’étape. Découvrez et essayez chaque type d’étape ci-dessous.

<!-- The following step-related topics are addressed on dedicated pages included in this section: -->

Les sujets suivants, liés aux étapes, sont traités sur des pages dédiées de cette section :

<!--
- [Resources References](/blueprints/steps/resources) allow you to use external files in Blueprints.

- Some steps have a shorthand version. Check the [Shorthands](/blueprints/steps/shorthands) section for more information about them.

- For each step listed below, you'll find both a "Blueprint API" and a "Function API". Refer to the [API Consistency](/blueprints/steps/api-consistency) page for further details.
-->

- Les [références de ressources](/blueprints/steps/resources) vous permettent d’utiliser des fichiers externes dans les Blueprints.

- Certaines étapes ont une version raccourcie. Consultez la section [Raccourcis](/blueprints/steps/shorthands) pour en savoir plus.

- Pour chaque étape listée ci-dessous, vous trouverez à la fois une « Blueprint API » et une « Function API ». Consultez la page [Cohérence des API](/blueprints/steps/api-consistency) pour plus de détails.

<div class="callout callout-tip">

<!-- The [WordPress Playground Step Library](https://akirk.github.io/playground-step-library/#) tool provides a visual interface to drag or click the steps to create a blueprint for WordPress Playground. You can also [create your own steps](https://github.com/akirk/playground-step-library/#contributing)! -->

L’outil [WordPress Playground Step Library](https://akirk.github.io/playground-step-library/#) fournit une interface visuelle où vous pouvez glisser les étapes ou cliquer dessus pour créer un Blueprint pour WordPress Playground. Vous pouvez aussi [créer vos propres étapes](https://github.com/akirk/playground-step-library/#contributing) !

</div>

---

import BlueprintStep from '@site/src/components/BlueprintsAPI/BlueprintStep';
import { BlueprintSteps, getStepAPI } from '@site/src/components/BlueprintsAPI/model';
import UpdateTopLevelToc from '@site/src/components/UpdateTopLevelToc';

<UpdateTopLevelToc
toc={toc}
tocItems={
BlueprintSteps
.map(name => ({
value: getStepAPI(name).stepId,
id: name,
level: 2
}))
} />

<span>
	{BlueprintSteps.map((name) => (
		<>
			<BlueprintStep name={name} key={name} />
			<hr/>
		</>
	))}
</span>
