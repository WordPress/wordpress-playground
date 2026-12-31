---
title: બ્લુપ્રિન્ટ સ્ટેપ્સ
sidebar_position: 3
slug: /blueprints/steps
description: steps પ્રોપર્ટીનો મુખ્ય API સંદર્ભ. બ્લુપ્રિન્ટમાં ઉપયોગ કરી શકાય તેવા તમામ પ્રકારના સ્ટેપ્સ વિશે જાણો.
---

<!-- # Steps -->

# સ્ટેપ્સ

<!-- The `steps` property of a Blueprint is an array of steps to run. For example this Blueprint logs the user in as an admin: -->

બ્લુપ્રિન્ટની `steps` પ્રોપર્ટી એ ચલાવવાના સ્ટેપ્સનો એરે છે. ઉદાહરણ તરીકે, આ બ્લુપ્રિન્ટ વપરાશકર્તાને એડમિન તરીકે લૉગ ઇન કરે છે:

```jsx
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
```

<!-- Each step is an object that contains a `step` property that specifies the type of step to run. The rest of the properties depend on the type of step. Learn and try each step type below. -->

દરેક સ્ટેપ એક ઑબ્જેક્ટ છે, જેમાં `step` પ્રોપર્ટી હોય છે. આ પ્રોપર્ટી જણાવે છે કે કયા પ્રકારનું સ્ટેપ ચલાવવાનું છે. બાકીની પ્રોપર્ટીઝ સ્ટેપના પ્રકાર પર આધાર રાખે છે. નીચે દરેક પ્રકારના સ્ટેપ વિશે જાણો અને તેને અજમાવી જુઓ.

<!-- The following step-related topics are addressed on dedicated pages included in this section: -->

સ્ટેપ્સને લગતા નીચેના વિષયો આ વિભાગના અલગ પેજ પર સમજાવવામાં આવ્યા છે:

<!--
- [Resources References](/blueprints/steps/resources) allow you to use external files in Blueprints.

- Some steps have a shorthand version. Check the [Shorthands](/blueprints/steps/shorthands) section for more information about them.

- For each step listed below, you'll find both a "Blueprint API" and a "Function API". Refer to the [API Consistency](/blueprints/steps/api-consistency) page for further details.
-->

- [સંસાધનો સંદર્ભો (Resources References)](/blueprints/steps/resources) ની મદદથી તમે બ્લુપ્રિન્ટમાં બાહ્ય ફાઇલોનો ઉપયોગ કરી શકો છો.

- કેટલાક સ્ટેપ્સનું શોર્ટહેન્ડ સ્વરૂપ પણ હોય છે. તેના વિશે વધુ માહિતી માટે [શોર્ટહેન્ડ્સ](/blueprints/steps/shorthands) વિભાગ જુઓ.

- નીચે આપેલા દરેક સ્ટેપ માટે તમને "Blueprint API" અને "Function API" બંને મળશે. વધુ વિગતો માટે [API સુસંગતતા](/blueprints/steps/api-consistency) પેજ જુઓ.

<div class="callout callout-tip">

<!-- The [WordPress Playground Step Library](https://akirk.github.io/playground-step-library/#) tool provides a visual interface to drag or click the steps to create a blueprint for WordPress Playground. You can also [create your own steps](https://github.com/akirk/playground-step-library/#contributing)! -->

[WordPress Playground Step Library](https://akirk.github.io/playground-step-library/#) ટૂલ એક વિઝ્યુઅલ ઇન્ટરફેસ આપે છે, જેમાં તમે સ્ટેપ્સને ડ્રેગ કરીને અથવા તેના પર ક્લિક કરીને વર્ડપ્રેસ પ્લેગ્રાઉન્ડ માટે બ્લુપ્રિન્ટ બનાવી શકો છો. તમે [તમારા પોતાના સ્ટેપ્સ પણ બનાવી શકો છો](https://github.com/akirk/playground-step-library/#contributing)!

</div>

---
```jsx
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
  } 
/>

<span>
  {BlueprintSteps.map((name) => (
    <>
      <BlueprintStep name={name} key={name} />
      <hr/>
    </>
  ))}
</span>
```
