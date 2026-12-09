---
slug: /contributing/coding-standards
title: कोडिंग तत्त्वे
description: उपयुक्त त्रुटी संदेश, किमान सार्वजनिक API आणि ब्लूप्रिंट्सवर लक्ष केंद्रित करणारी, प्लेग्राउंडची कोडिंग तत्त्वे तपशीलवार सांगते.
---

# कोडिंग तत्त्वे

<!--
# Coding principles
-->

## त्रुटी संदेश {#error-messages}

<!--
## Error messages
-->

चांगला त्रुटी संदेश वापरकर्त्याला पुढे कोणते टप्पे करावेत हे सांगतो. प्लेग्राउंडच्या [सार्वजनिक API](/developers/apis/) कडून येणाऱ्या त्रुटींमध्ये कोणतीही संदिग्धता असल्यास, ते डेव्हलपर्सना इश्यू उघडण्यास प्रवृत्त करेल.

<!--
A good error message informs the user of the following steps to take. Any ambiguity in errors thrown by Playground [Public APIs](/developers/apis/) will prompt the developers to open issues.
-->

उदाहरणार्थ, नेटवर्क त्रुटीचा विचार करा – आपण त्रुटीचा प्रकार ओळखून पुढील टप्पे सांगणारा संबंधित संदेश दाखवू शकतो का?

<!--
Consider a network error, for example—can we infer the type of error and display a relevant message summarizing the next steps?
-->

- **नेटवर्क त्रुटी**: "आपल्या इंटरनेट कनेक्शनमध्ये थोडा व्यत्यय आला. पृष्ठ पुन्हा लोड करून पाहा.
- **404**: "फाईल सापडली नाही".
- **403**: "सर्व्हरने फाईलचा प्रवेश अडवला".
- **CORS**: हे ब्राउझरचे सुरक्षा वैशिष्ट्य आहे हे स्पष्ट करा आणि सविस्तर स्पष्टीकरणाची (MDN किंवा इतर विश्वसनीय स्रोतावरील) लिंक जोडा. वापरकर्त्याला आपली फाईल `raw.githubusercontent.com` सारख्या दुसऱ्या ठिकाणी हलवण्यास सुचवा, आणि आपल्या सर्व्हरवर CORS हेडर्स कसे सेट करावेत हे सांगणाऱ्या स्रोताची लिंक द्या.

<!--
-   **Network error**: "Your internet connection twitched. Try to reload the page.
-   **404**: "Could not find the file".
-   **403**: "The server blocked access to the file".
-   **CORS**: clarify it's a browser security feature and add a link to a detailed explanation (on MDN or another reliable source). Suggest the user move their file somewhere else, like `raw.githubusercontent.com`, and link to a resource explaining how to set up CORS headers on their servers.
-->

आम्ही कोड फॉरमॅटिंग आणि लिंटिंग आपोआप हाताळतो. निवांत राहा, बिनधास्त टाइप करा, आणि यंत्रांना काम करू द्या.

<!--
We handle code formatting and linting automatically. Relax, type away, and let the machines do the work.
-->

## सार्वजनिक API {#public-api}

<!--
## Public API
-->

प्लेग्राउंडचे उद्दिष्ट API ची व्याप्ती शक्य तितकी मर्यादित ठेवणे हे आहे.

<!--
Playground aims to keep the narrowest possible API scope.
-->

सार्वजनिक API जोडणे सोपे असते आणि काढणे कठीण. नवीन API आणण्यासाठी फक्त एक पीआर पुरेसा आहे, पण तो काढण्यासाठी हजार पीआर लागू शकतात, विशेषतः इतर प्रकल्पांनी तो आधीच वापरला असेल तर.

<!--
Public APIs are easy to add and hard to remove. It only takes one PR to introduce a new API, but it may take a thousand to remove it, especially if other projects have already consumed it.
-->

- अनावश्यक फंक्शन्स, क्लासेस, कॉन्स्टंट्स किंवा इतर घटक उघड करू नका.

<!--
-   Don't expose unnecessary functions, classes, constants, or other components.
-->

## ब्लूप्रिंट्स {#blueprints}

<!--
## Blueprints
-->

[ब्लूप्रिंट्स](/blueprints/getting-started) हा प्लेग्राउंडशी संवाद साधण्याचा प्राथमिक मार्ग आहे. ह्या JSON फाईल्स प्लेग्राउंड क्रमाने चालवत असलेल्या स्टेप्सचा संच वर्णन करतात.

<!--
[Blueprints](/blueprints/getting-started) are the primary way to interact with Playground. These JSON files describe a set of steps that Playground executes in order.
-->

### मार्गदर्शक तत्त्वे {#guidelines}

<!--
### Guidelines
-->

ब्लूप्रिंट स्टेप्स **संक्षिप्त आणि केंद्रित** असाव्यात. त्यांनी एकच गोष्ट करावी आणि ती उत्तम करावी.

<!--
Blueprint steps should be **concise and focused**. They should do one thing and do it well.
-->

- नवीन स्टेप तयार करायची असल्यास, आधी अस्तित्वातील एका स्टेपचे रिफॅक्टरिंग करून पाहा.
- ते पुरेसे नसल्यास, नवीन स्टेप नवीन क्षमता देते याची खात्री करा. अस्तित्वातील स्टेप्सची कार्यक्षमता पुन्हा तयार करू नका.
- ती स्टेप एकापेक्षा जास्त वेळा बोलावली जाईल असे गृहीत धरा.
- ती विशिष्ट क्रमाने चालेल असे गृहीत धरा.
- ते पडताळण्यासाठी युनिट टेस्ट्स जोडा.

<!--
-   If you need to create a new step, try refactoring an existing one first.
-   If that's not enough, ensure the new step delivers a new capability. Don't replicate the functionality of existing steps.
-   Assume the step would be called more than once.
-   Assume it would run in a specific order.
-   Add unit tests to verify that.
-->

ब्लूप्रिंट्स **सहजसोप्या आणि सरळ** असाव्यात.

<!--
Blueprints should be **intuitive and straightforward**.
-->

- ऐच्छिक असू शकणारे आर्ग्युमेंट्स आवश्यक करू नका.
- साधे आर्ग्युमेंट वापरा. उदाहरणार्थ, `path` ऐवजी `slug`.
- कॉन्स्टंट्स व्हर्च्युअल JSON फाईल्समध्ये परिभाषित करा – PHP फाईल्स बदलू नका.
- ब्लूप्रिंटसाठी TypeScript टाइप परिभाषित करा. प्लेग्राउंड अशाच प्रकारे आपली JSON स्कीमा तयार करते.
- ब्लूप्रिंट स्टेप हाताळण्यासाठी एक फंक्शन लिहा. आपण परिभाषित केलेल्या टाइपचे आर्ग्युमेंट स्वीकारा.
- डॉक स्ट्रिंगमध्ये वापराचे उदाहरण द्या. ते डॉक्युमेन्टेशनमध्ये आपोआप दिसते.

<!--
-   Don't require arguments that can be optional.
-   Use plain argument. For example, `slug` instead of `path`.
-   Define constants in virtual JSON files—don't modify PHP files.
-   Define a TypeScript type for the Blueprint. That's how Playground generates its JSON schema.
-   Write a function to handle a Blueprint step. Accept the argument of the type you defined.
-   Provide a usage example in the doc string. It's automatically reflected in the docs.
-->
