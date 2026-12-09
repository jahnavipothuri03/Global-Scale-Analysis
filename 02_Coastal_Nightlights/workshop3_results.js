// Workshop 3 - Results Review
var nl_result = ee.FeatureCollection('projects/corded-observer-514212-g7/assets/nl_changePerEcoregion');
Map.addLayer(nl_result, {color: 'black'}, 'Nightlight Results');
print(nl_result.first());
//
//Visualise the result
var empty = ee.Image(0).byte();
var palette = ['green', 'yellow', 'orange', 'red'];
var nlChangeMap = empty.paint({featureCollection: nl_result, color: 'mean'});
Map.addLayer(nlChangeMap, {min: 0, max: 50, palette: palette}, 'Nightlight Change Results');
//
