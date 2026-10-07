---
title: QuestionnaireForm.Navigation.PreviousButton
description: Return to the previous questionnaire item
sidebar_position: 7
---

# QuestionnaireForm.Navigation.PreviousButton

The previous button is a React Native Paper `Button` with `mode="outlined"`. It is hidden on the first item and returns to the previous enabled item/page when pressed.

It accepts the shared navigation button props. The component owns `onPress`; caller `onPress` is not invoked. Pass children to replace the localized `common.previous` label.
