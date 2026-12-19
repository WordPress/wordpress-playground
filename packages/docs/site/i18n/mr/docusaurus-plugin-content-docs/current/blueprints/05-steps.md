---
title: ब्लूप्रिंट स्टेप्स
sidebar_position: 3
slug: /blueprints/steps
description: steps प्रॉपर्टीसाठी मुख्य API संदर्भ. ब्लूप्रिंटमध्ये वापरता येणारे सर्व उपलब्ध स्टेप प्रकार जाणून घ्या.
---

# स्टेप्स {#steps}

<!--
# Steps
-->

ब्लूप्रिंटची `steps` प्रॉपर्टी म्हणजे चालवायच्या स्टेप्सचा ॲरे. उदाहरणार्थ, हा ब्लूप्रिंट युझरला ॲडमिन म्हणून लॉग इन करतो:

<!--
The `steps` property of a Blueprint is an array of steps to run. For example this Blueprint logs the user in as an admin:
-->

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

प्रत्येक स्टेप हा एक ऑब्जेक्ट असतो, ज्यात कोणत्या प्रकारची स्टेप चालवायची हे सांगणारी `step` प्रॉपर्टी असते. उर्वरित प्रॉपर्टीज स्टेपच्या प्रकारावर अवलंबून असतात. खाली प्रत्येक स्टेप प्रकार जाणून घ्या आणि वापरून पहा.

<!--
Each step is an object that contains a `step` property that specifies the type of step to run. The rest of the properties depend on the type of step. Learn and try each step type below.
-->

स्टेप्सशी संबंधित पुढील विषय ह्या विभागातील स्वतंत्र पृष्ठांवर दिले आहेत:

<!--
The following step-related topics are addressed on dedicated pages included in this section:
-->

- [रिसोर्स रेफरन्सेस](/blueprints/steps/resources) मुळे आपण ब्लूप्रिंट्समध्ये बाह्य फाईल्स वापरू शकता.

<!--
- [Resources References](/blueprints/steps/resources) allow you to use external files in Blueprints.
-->

- काही स्टेप्सची शॉर्टहँड आवृत्तीही असते. त्यांच्याविषयी अधिक माहितीसाठी [शॉर्टहँड्स](/blueprints/steps/shorthands) विभाग पहा.

<!--
- Some steps have a shorthand version. Check the [Shorthands](/blueprints/steps/shorthands) section for more information about them.
-->

- खाली दिलेल्या प्रत्येक स्टेपसाठी आपल्याला "ब्लूप्रिंट API" आणि "फंक्शन API" दोन्ही मिळतील. अधिक तपशीलासाठी [API सुसंगतता](/blueprints/steps/api-consistency) पृष्ठ पहा.

<!--
- For each step listed below, you'll find both a "Blueprint API" and a "Function API". Refer to the [API Consistency](/blueprints/steps/api-consistency) page for further details.
-->

<div class="callout callout-tip">

[वर्डप्रेस प्लेग्राउंड स्टेप लायब्ररी](https://akirk.github.io/playground-step-library/#) हे साधन वर्डप्रेस प्लेग्राउंडसाठी ब्लूप्रिंट तयार करण्याकरिता स्टेप्स ड्रॅग किंवा क्लिक करता येणारा व्हिज्युअल इंटरफेस पुरवते. आपण [स्वतःच्या स्टेप्सही तयार करू शकता](https://github.com/akirk/playground-step-library/#contributing)!

<!--
The [WordPress Playground Step Library](https://akirk.github.io/playground-step-library/#) tool provides a visual interface to drag or click the steps to create a blueprint for WordPress Playground. You can also [create your own steps](https://github.com/akirk/playground-step-library/#contributing)!
-->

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
