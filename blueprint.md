
# Lotto Number Generator

## Overview

This project is a simple, visually appealing web application for generating lottery numbers. It's built with modern HTML, CSS, and JavaScript, following best practices for web development and utilizing Web Components for a modular structure.

## Implemented Features

*   **Lottery Number Generation:** Generates a set of 6 unique random numbers between 1 and 45.
*   **Modern UI:** A clean and modern user interface with a responsive design that works on both desktop and mobile devices.
*   **Visual Polish:** Includes a subtle background texture, gradients, and shadows to create a premium feel.
*   **Web Component:** A `<lotto-display>` custom element encapsulates the display of the lottery numbers, making the code more modular and reusable.

## Current Plan

*   **Refactor with Web Components:** Create a `<lotto-display>` Web Component to encapsulate the lottery number display logic and structure. This will make the main HTML file cleaner and the component reusable.
*   **Modernize CSS:**
    *   Use CSS Variables for a centralized color palette.
    *   Introduce `@layer` to structure the CSS and manage potential conflicts.
    *   Apply subtle animations to the number generation for a more dynamic user experience.
    *   Use `oklch` for more vibrant and consistent colors.
*   **Enhance JavaScript:** Update the main script to interact with the new Web Component and streamline the number generation process.
*   **Improve Accessibility:** Ensure the application is accessible by using semantic HTML and providing appropriate ARIA attributes where necessary.
