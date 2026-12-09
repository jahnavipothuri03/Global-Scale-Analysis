// WORKSHOP 3 - NIGHTLIGHTS IN GLOBAL COASTLINES
// Population
var population = ee.ImageCollection("CIESIN/GPWv411/GPW_Population_Count");
print(population);
//

// Import 2 images for the start and the end
var population_2000 = ee.Image('CIESIN/GPWv411/GPW_Population_Count/gpw_v4_population_count_rev11_2000_30_sec');
var population_2015 = ee.Image('CIESIN/GPWv411/GPW_Population_Count/gpw_v4_population_count_rev11_2015_30_sec');
print(population_2000);
//

//Visualise the data
var population_vis = {'max': 1000.0, 'palette': ['#ffffe7', '#86a192', '#509791', '#307296', '#2c4484', '#000066'], 'min': 0.0}; 
Map.addLayer(population_2000, population_vis, 'population_count_2000');
Map.addLayer(population_2015, population_vis, 'population_count_2015');
//

//Nightlight data
var nl = ee.ImageCollection("NOAA/DMSP-OLS/NIGHTTIME_LIGHTS");
print(nl);

// Get two images for start and end
var nl_2000 = ee.Image('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F142000');
var nl_2013 = ee.Image('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F182013');
print(nl_2000);
print(nl_2013);
//

//Select the band
var nl_2000 = ee.Image('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F142000').select(['avg_vis'], ['nightlight']);
var nl_2013 = ee.Image('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F182013').select(['avg_vis'], ['nightlight']);
print('nightlight 2000 processed', nl_2000);
//

//Viz the nightlights
var grid = ee.FeatureCollection(ee.List.sequence(-180, 175, 5).map(function(lon) {
return ee.List.sequence(-85, 80, 5).map(function(lat) {return ee.Feature(ee.Geometry.Rectangle([lon,lat, ee.Number(lon).add(5), ee.Number(lat).add(5)], 'EPSG:4326', false)
); }); 
}).flatten());
Map.addLayer(grid, {color: 'white'}, '5 Degree Grid');
//

//NIghtlights viz
var nighttimeLightsVis = {min: 0,max: 63, palette: ['000000', 'ffffcc', 'ffeda0', 'feb24c', 'f03b20']};
Map.addLayer(nl_2000, nighttimeLightsVis, 'Nighttime Lights 2000');
Map.addLayer(nl_2013, nighttimeLightsVis, 'Nighttime Lights 2013');
//

//Import the coastline data set
var coast = ee.FeatureCollection('projects/UQ_intertidal/dataMasks/naturalEarthCoastline_v1');
Map.addLayer(coast, {color: 'yellow'}, 'Coast');
//
var coastGrids = grid.filterBounds(coast);
Map.addLayer(coastGrids, {color: 'black'}, 'Coastal Grids');
//

//Prepare the global analysis
var pop_change = population_2015
  .subtract(population_2000)
  .clip(coastGrids);
Map.addLayer(pop_change, {palette: ['red', 'black', 'lime'], min: -500, max: 500}, 'pop_change', true, 0.9);
//
var nl_change = nl_2013
  .subtract(nl_2000)
  .clip(coastGrids);
Map.addLayer(nl_change, {palette: ['red', 'black', 'lime'], min: -50, max: 50}, 'nl_change', true, 0.9);
//

//average change in nightlights per eco-region
var nl_changePerEcoregion = nl_change.reduceRegions({
  collection: coastGrids,
  reducer: ee.Reducer.mean(),
  scale: 1000});
print('Nightlight results with values', nl_changePerEcoregion.filter(ee.Filter.notNull(['mean'])).limit(5));
var pop_changePerEcoregion = pop_change.reduceRegions({
  collection: coastGrids,
  reducer: ee.Reducer.mean(),
  scale: 1000});
Export.table.toAsset({
  collection: pop_changePerEcoregion,
  description: 'export_pop_toAsset',
  assetId: 'pop_changePerEcoregion'
});
Export.table.toAsset({
  collection: nl_changePerEcoregion,
  description: 'export_nl_toAsset',
  assetId: 'nl_changePerEcoregion'
});
//






