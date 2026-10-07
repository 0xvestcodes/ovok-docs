---
title: QuestionnaireForm.Navigation.NextButton
description: Advance to the next enabled questionnaire item
sidebar_position: 6
---

# QuestionnaireForm.Navigation.NextButton

The next button is a React Native Paper `Button` with `mode="contained"`. It is hidden on the final enabled item, disabled when the current item is required but unanswered, and disabled while submission is in flight.

It accepts the shared navigation button props. The component owns `onPress`; caller `onPress` is not invoked. Pass children to replace the localized `common.next` label.
