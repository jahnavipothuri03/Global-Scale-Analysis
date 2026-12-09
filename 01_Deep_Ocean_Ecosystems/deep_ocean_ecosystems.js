// MB5370- Module5: Global Scale Analysis
//Assignment: Mapping the world's deep_ocean_ecosystems

// STEP 1: Crate a new script and save it

//STEP 2: Find and import the ETOPO1 dataset

//STEP 3: Select and visualise the ocean baythmetry
// Select the bedrock elevation band
var bathymetry = image.select('bedrock');

//Display global ocean-floor elevation
Map.setCenter(0, 0, 2);
Map.addLayer(bathymetry, {min: -11000, max: 0, palette: ['081D58', '225EA8', '41B6C4', 'C7E9B4']}, 'ETOPO1 Ocean Bathymetry');

//Check the selected dataset.
print('ETOPO1 bedrock bathymetry:', bathymetry);

//STEP 4: Identify hadal trenches and troughs (>6000 m depth)
var hadal = bathymetry.lt(-6000).selfMask();
Map.addLayer(hadal, {palette: ['4B0082']}, 'Hadal Trenches and Troughs (>6000 m)');
print ('Hadal trenches and troughs:', hadal);

//STEP 5: The Abyssal Plains Layer (3000-6000 m depth)
var abyssal = bathymetry.gte(-6000).and(bathymetry.lte(-3000)).selfMask();
Map.addLayer(abyssal, {palette: ['2563EB']}, 'Abyssal Plains (3000-6000 m)');
print('Abyssal plains:', abyssal);

//STEP 6: The continental and Island Slopes (250-3000 m depth)
var continentalSlopes = bathymetry.gte(-3000).and(bathymetry.lte(-250)).selfMask();
Map.addLayer(continentalSlopes, {palette: ['F59E0B']}, 'Continental and Island Slopes (250-3000 m)');
print('Continental and island slopes:', continentalSlopes);

//STEP 7: Identify submarine canyons (depth > 200 m AND seabed slope > 6 degrees)
// Calculate seabed slope in degrees
var seabedSlope = ee.Terrain.slope(bathymetry);
// Apply both depth and slope conditions
var submarineCanyons = bathymetry.lt(-200).and(seabedSlope.gt(6)).selfMask();
Map.addLayer(submarineCanyons, {palette: ['E63946']}, 'Submarine Canyons (>200 m depth, >6°  slope)');
print('Seabed slope (degrees):', seabedSlope);
print('Submarine canyon candidate areas:', submarineCanyons);

//STEP8: External vector dataset imported into GEE
// Import and combine Australian MPA
//Source: protected Planet
var mpaPart1 = ee.FeatureCollection('projects/corded-observer-514212-g7/assets/Australia_MPA_Part1');
var mpaPart2 = ee.FeatureCollection('projects/corded-observer-514212-g7/assets/Australia_MPA_Part2');
var mpaPart3 = ee.FeatureCollection('projects/corded-observer-514212-g7/assets/Australia_MPA_Part3');

//Combine the uploaded datasets together
var australianMPAs = mpaPart1.merge(mpaPart2).merge(mpaPart3);

//Display protected area boundaries
Map.addLayer(australianMPAs.style({color: '00FFCC', fillColor: '00000000', width: 2}), {}, 'Australian Marine Protected Areas');

//Review the imported vector data
print('Australian protected areas:', australianMPAs.size());
print('Sample protected area:', australianMPAs.first());

//Zoom to Australia
Map.setCenter(134, -25, 4);

//STEP9: Create a lengend for the deep-ocean ecosystems map
var legend = ui.Panel({
  style: {
    position: 'bottom-left', 
    padding: '10px 15px', 
    backgroundColor: 'FFFFFF'}
});
legend.add(ui.Label({
  value: 'Deep-Ocean Ecosystems', 
  style:{
    fontWeight: 'bold', 
    fontSize: '16px', 
    margin: '0 0 8px 0'}}));

function addLegendRow(color, name){var colorBox = ui.Label({
  style: {
    backgroundColor: '#' + color,
    padding: '8px',
    margin: '0 8px 4px 0'
  }
});
var label = ui.Label({
  value: name,
  style: {margin: '0 0 4px 0'}});
legend.add(ui.Panel({
  widgets: [colorBox, label],
  layout: ui.Panel.Layout.Flow('horizontal')
}));
}
addLegendRow('4B0082', 'Hadal trenches (>6000 m)');
addLegendRow('2563EB', 'Abyssal plains (3000–6000 m)');
addLegendRow('F59E0B', 'Continental and island slopes (250–3000 m)');
addLegendRow('E63946', 'Submarine canyon candidates');
addLegendRow('00FFCC', 'Australian protected areas (boundaries)');
Map.add(legend);

//
