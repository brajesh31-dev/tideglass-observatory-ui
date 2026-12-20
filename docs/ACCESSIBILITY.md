# Accessibility checks

- Native slider semantics on the time dial, with exact time and simulated height as value text. Pointer cancellation restores the prior value.
- Real range inputs for both depth stops. The limits cannot cross, and the selected interval is written out below the rail.
- Real radio groups for the aperture, sample jar and direction choices. Selected choices have distinct text or shapes, not only color.
- Native details and summary for the physical chart fold. The fold keeps focus on its handle.
- Native button for the observation stamp. Pointer cancellation, early release and keyboard blur prevent a mark. Space or Enter can hold it; an assistive-technology activation can also stamp directly. The mark is announced once.
- Motion preferences remove transitions or idle ripple; they do not disable the controls.
- Browser tests check actual keyboard, desktop gestures and phone touch, including width at 320px and 390px. The controls rely on the host device's system fonts. No audio cue is required.
