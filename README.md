# GLOBAL SCALE ANALYSIS - MARINE SPATIAL SCIENCE

## Author: Jahnavi Pothuri
## Course: MB5370 - Techniques in Marine Science 1
## Programme: Master of Marine Biology
## Institution: James Cook University

# PROJECT OVERVIEW
This repository documents my practical work in global-scale marine spatial analysis using Google Earth Engine (GEE) and JavaScript. The module explores how remotely sensed datasets, spatial classification and environmental information can support marine ecological research and conservation planning.

The three analytical workflows focus on deep-ocean ecosystem mapping, coastal nightlight analysis and coral reef habitat assessment.

# REPOSITORY STRUCTURE
## 1. Deep_Ocean_Ecosystems - Bathymetric classification, marine protected areas and interactive ecosystem mapping
## 2. Coastal_Nightlights - Spatial assessment of coastal nighttime illumination and population change
## 3. Allen_Coral_Atlas - Coral/Algae habitat quantification and research station ranking

# 1. DEEP-OCEAN ECOSYSTEM MAPPING

This workflow uses bathymetric information to classify broad deep-ocean environments, including hadal zones, abyssal environments, continental and island slopes, and potential submarine canyons.

Australian marine protected area boundaries were incorporated as an external vector dataset to provide additional conservation context. The final output was developed into an interactive Earth Engine application with custom visualisation parameters and a map legend.


### Primary Datasets:  
1. NOAA ETOPO1 global elevation and bathymetry
   
3. Protected Planet protected area boundary data

### Outputs: 
1.JavaScript workflow

2.Launch the interactive deep-ocean ecosytems application

# 2. COASTAL NIGHTLIGHT ANALYSIS

This workflow investigates spatial changes in nighttime illumination along global coastal regions using satellite-derived nightlight observations. Population datasets were also incorporated to explore changes in coastal human presence.

A five-degree spatial grid was generated to support regional aggregation and comparison.

### Primary Datasets: 
1.NOAA DMSP-OLS Nighttime Lights

2.Gridded Population of the World, Version 4.11

3.Natural Earth coastline data

### Outputs: 
1.Coastal nightlight analysis script

2.Nightlight results visualisation

The nighttime illumination analysis compared observations from 2000 and 2013, while the population workflow considered 2000 and 2015. The nightlight export was completed; however, the population export encountered computational constraints.


# 3. ALLEN CORAL ATLAS - RESEARCH STATION ASSESSMENT

This workflow evaluates mapped coral/algae habitat surrounding ten marine research stations using the Allen Coral Atlas benthic habitat dataset.

An 800-metre buffer was established around each research station, and pixel-based area calculations were used to quantify the surrounding coral/algae habitat. Research stations were subsequently ranked according to their mapped habitat area.

Heron Island recorded the largest mapped coral/algae habitat area among the ten selected stations.

### Primary Datasets:
1.Allen Coral Atlas Reef Habitat Mapping, Version 2.0

### Outputs: 
1.Coral habitat analysis script

2.Research station ranking results (CSV)


# TECHNICAL AND ANALYTICAL SKILLS

1. Google Earth Engine and JavaScript
2. Raster and vector data integration
3. Satellite-derived environmental data processing
4. Bathymetric classification
5. Spatial filtering and regional aggregation
6. Buffer analysis and pixel-based area estimation
7. Interactive geospatial application development
8. Reproducible scientific documentation and version control


# METHODOLOGICAL CONSIDERATIONS

The analytical outputs are influenced by dataset resolution, classification accuracy, spatial thresholds and computational limitations.

Bathymetric classifications represent broad environmental categories rather than independently validated biological ecosystem boundaries. Nighttime illumination provides an indirect indicator of human activity, while mapped coral/algae habitat should not be interpreted as a direct measurement of live coral cover.

Research station rankings provide a spatial basis for preliminary site selection but do not independently account for accessibility, accommodation, logistical costs or fieldwork feasibility.

Some scripts depend on Earth Engine assets that may require additional access permissions.


# REFLECTION

This module strengthened my understanding of how cloud-based geospatial platforms can be applied to marine ecological questions at different spatial scales. Working with bathymetric, satellite-derived and habitat classification datasets highlighted the importance of selecting appropriate spatial parameters and recognising the limitations of remotely sensed information.

These workflows provide a foundation for applying spatial data science to future marine conservation, habitat assessment and ecological research.


# DATA SOURCES AND RESOURCES

1. Google Earth Engine
2. Google Earth Engine Data Catalogue
3. NOAA ETOPO1
4. Protected Planet
5. Allen Coral Atlas
6. NASA SEDAC


# ACKNOWLEDGEMENTS

These workflows were developed through practical exercises in class. the original teaching materials and external datasets are acknowledged as the foundation for the analytical workflows presented in this repository.
