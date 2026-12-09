//Workshop 4 Allen Coral Altas


// AIM: To compare mapped coral algae habitat within 800m of research stations using Google earth Engine.

//=================================================================
// 1. GLOBAL ANALYSIS:
//=====================================================================
//Max snorkelling limit distance from each research station
var distance = 800; //metres
Map.setOptions('SATELLITE'); // using satellite imagery
Map.setCenter(151.914, -23.441,17); // coordinates gathered to centre the map on Heron Island

//==========================================================================
// 2. RESEARCH STATION LOCATIONS:
//===================================================================================
var HeronIsland = ee.Feature(ee.Geometry.Point([151.91400746, -23.44100605]), {station: 'Heron Island'});
var HamiltonIsland = ee.Feature(ee.Geometry.Point([148.95757924, -20.34639327]), {station: 'Hamilton Island'});
var LizardIsland = ee.Feature(ee.Geometry.Point([145.44647541, -14.66767257]), {station: 'Lizard Island'});
var DaydreamIsland = ee.Feature(ee.Geometry.Point([148.81555647, -20.25161732]), {station: 'Daydream Island'});
var OrpheusIsland = ee.Feature(ee.Geometry.Point([146.49992691, -18.63411616]), {station: 'Orpheus Island'});
var OneTreeIsland = ee.Feature(ee.Geometry.Point([152.09257, -23.48768]), {station: 'One Tree Island'});
var GumpStation = ee.Feature(ee.Geometry.Point([-149.82637, -17.49046]), {station: 'Gump Research Station'});
var BocasStation = ee.Feature(ee.Geometry.Point([-82.25785, 9.35082]), {station: 'Bocas del Toro'});
var SesokoStation = ee.Feature(ee.Geometry.Point([127.86610, 26.63598]), {station: 'Sesoko Research Station'});
var PalauStation = ee.Feature(ee.Geometry.Point([134.46656, 7.33872]), {station: 'Palau Coral Reef Center'});

// Create a feature collection
var field_stations = ee.FeatureCollection([HeronIsland, HamiltonIsland, LizardIsland, DaydreamIsland, OrpheusIsland, OneTreeIsland, GumpStation, BocasStation, SesokoStation, PalauStation]);
// Inspect the research stations
print('Research stations:', field_stations);
print('Number of stations:', field_stations.size())
// Display the station points
Map.addLayer(field_stations, {color: 'yellow'}, 'Research stations');
Map.centerObject(field_stations, 6);

//===================================================================================
// 3. ALLEN CORAL ATLAS DATA:
//========================================================================================
// Inspect the dataset
print('Allen Coral Atlas:', aca);
print('ACA band names:', aca.bandNames());
// Display the benthic habitat layer
Map.addLayer(aca.select('benthic').selfMask(), {}, 'ACA Benthic Habitat');
//Zoom to the Heron Island
Map.setCenter(151.914, -23.441, 13);
//
//===================================================================================
// 4. SELECT CORAL/ALGAE HABITAT:
//===========================================================================================

//Select the Benthic habitat band
var benthic = aca.select('benthic');

//Coral/algae is a class 15 in ACA vs.0
//Create a binary image:
// 1 = coral/algae, 0 = other classes
var coral_binary = benthic.eq(15);
var coral = coral_binary.selfMask(); // masking all non-coral/algae pixels

// Display coral/algae habitat on map
Map.addLayer(coral, {min:0, max:1, palette: ['00FFFF']}, 'Coral/Algae Habitat');
//Review the results
print('Binary coral image:', coral_binary);
print('Masked coral image:', coral);
//
//===========================================================================================
// 5. BUFFER ONE RESEARCH STATION:
//===================================================================================================

// Select the first research station
var firstStation = ee.Feature(field_stations.first());

//Create 800 m buffer
var buffered = firstStation.buffer(distance);
print('First station buffer:', buffered);

// Display the buffer on the map
Map.addLayer(buffered, {color: 'red'}, 'First Station - 800m Buffer');
//Zoom to the buffered station
Map.centerObject(buffered, 13);
//
//==========================================================================================
// 6. BUFFER ALL RESEARCH STATIONS:
//============================================================================================

//Create a fucntion that buffers each research station by 800 m
var bufferer = function(feature){var bufferedFeature = feature.buffer(distance);
return bufferedFeature};

//Apply the fucntion to all stations
var bufferedStations = field_stations.map(bufferer);
//Inspect the buffered stations
print('Buffered stations:', bufferedStations);
print('Number of buffered stations:', bufferedStations.size());

//Display all station buffers
Map.addLayer(bufferedStations, {color: 'orange'}, 'All Research Station Buffers');
//
//Zoom out to display all stations
Map.centerObject(bufferedStations);
//
//==================================================================================
// 7. CALCULATE CORAL/ALGAE AREA:
//==================================================================================

//Calculating the area within each buffered station
var coral_area_image = coral.multiply(ee.Image.pixelArea());
//Sum the total coral/algae area within each buffered station
var coral_area = coral_area_image.reduceRegions({collection: bufferedStations, reducer: ee.Reducer.sum(), scale: 5});
//Inspect the calculated results
print('Coral area results:', coral_area);
//Dsiplay the analysed station buffers
Map.addLayer(coral_area, {color: 'lavender'}, 'Coral Area Results');
//
//============================================================================
// 8. RANK THE RESEARCH STATIONS:
//=============================================================================

// Sort the stations by coral/algae area. false = descending
var rankedStations = coral_area.sort('sum', false);

//Display ranked results
print('Ranked research stations:', rankedStations);

//Identify station with highest area
var bestStation = ee.Feature(rankedStations.first());

print('Station with highest coral/algae area:', bestStation);

//Display station name sin ranked order
print('Station ranking:', rankedStations.aggregate_array('station'));

//Display coral/algae areas in square metres
print('Coral/algae area (m2):', rankedStations.aggregate_array('sum'));
//
//=============================================================================
//EXPORT RESULTS TO GOOGLE DRIVE AS A CSV FILE
//=======================================================================================

Export.table.toDrive({
  collection: rankedStations,
  description: 'workshop4_coral_results',
  fileNamePrefix: 'research_stations_coral_area',
  fileFormat: 'CSV',
  selectors: ['station', 'sum']
});
//
//=================================================================
// 10. EXPORT ACA RASTER
//===================================================================

//Create an 800 m buffer around Orpheus Island
var geometry = OrpheusIsland.buffer(distance).geometry();

//Clip the Allen Coral Atlas Image
var exportImage = aca.clip(geometry);

//Display the clipped benthic habitat
Map.addLayer(exportImage.select('benthic').selfMask(), {}, 'ACA Orpheus Island');

//Export the image to drive
Export.image.toDrive({
  image: exportImage,
  description: 'exportImageToDrive',
  fileNamePrefix: 'aca_orpheus',
  region: geometry,
  fileFormat: 'GeoTIFF',
  scale: 5,
  maxPixels: 1e9
});
//

Map.setCenter(151.914, -23.441, 13);

// Legend for research station habitat assessment
var legend = ui.Panel({
  style: {
    position: 'bottom-left',
    padding: '10px 15px',
    backgroundColor: 'white'
  }
});

legend.add(ui.Label({
  value: 'Coral Reef Habitat Assessment',
  style: {
    fontWeight: 'bold',
    fontSize: '14px'
  }
}));

function legendRow(color, label) {
  return ui.Panel({
    widgets: [
      ui.Label('', {
        backgroundColor: color,
        padding: '9px',
        margin: '0 8px 5px 0'
      }),
      ui.Label(label)
    ],
    layout: ui.Panel.Layout.Flow('horizontal')
  });
}

legend.add(legendRow('#00FFFF', 'Coral/Algae Habitat'));
legend.add(legendRow('#FF0000', '800 m Assessment Buffer'));
legend.add(legendRow('#FFA500', 'Research Station'));

legend.add(ui.Label({
  value: 'Source: Allen Coral Atlas v2.0',
  style: {
    fontSize: '11px',
    color: 'gray'
  }
}));

Map.add(legend);
//
