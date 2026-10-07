# ObservationDetail

The ObservationDetail module provides a comprehensive solution for displaying detailed healthcare observation data in a structured, scrollable layout. Built as a compound component system optimized for medical data presentation with support for various data types, photos, and resource information.

## Overview

The ObservationDetail module offers specialized components for presenting healthcare observations including vital signs, measurements, questionnaire responses, and medical images. All components follow healthcare data display standards with automatic spacing, theming, and safe area handling.

### Key Features

- **Compound Architecture**: Flexible structure with composable sub-components for different data types
- **Healthcare Data Types**: Support for measurements, questionnaires, photos, and resource information
- **Scrollable Layout**: Safe area-aware scrolling with automatic spacing and padding
- **Photo Management**: Advanced photo preview with FlashList performance and modal viewing
- **Data Presentation**: Structured display of label-value pairs and text content
- **Resource Integration**: Display of data sources with optional imagery
- **Theme Integration**: Consistent styling with Material Design 3 theming
- **Responsive Design**: Automatic layout adaptation for different screen sizes

### Core Components

- **[ObservationDetail](/native-sdk/components/observation-detail/observation-detail)** - Main scrollable container component
- **[ObservationDetail.DateTime](/native-sdk/components/observation-detail/date-time)** - Date and time display component
- **[ObservationDetail.DataContainer](/native-sdk/components/observation-detail/data-container)** - Card container for structured data
- **[ObservationDetail.SingleCardDataRow](/native-sdk/components/observation-detail/single-card-data-row)** - Label-value data row
- **[ObservationDetail.TextData](/native-sdk/components/observation-detail/text-data)** - Text content display
- **[ObservationDetail.Resource](/native-sdk/components/observation-detail/resource)** - Data source information display
- **[ObservationDetail.PhotoPreview](/native-sdk/components/observation-detail/photo-preview)** - Photo gallery with modal preview

### Architecture

The ObservationDetail module follows the SDK's compound component pattern:

- **Scrollable Container**: `ObservationDetail` serves as the main scrollable layout
- **Data Sections**: Components group related information in themed containers
- **Flexible Composition**: Mix and match components based on observation type
- **Performance Optimized**: Efficient rendering for complex medical data
