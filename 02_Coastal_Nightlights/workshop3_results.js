// Workshop 3 - Results Review
var nl_result = ee.FeatureCollection('projects/corded-observer-514212-g7/assets/nl_changePerEcoregion');
Map.addLayer(nl_result, {color: 'black'}, 'Nightlight Results');
print(nl_result.first());
//
//Visualise the result
var empty = ee.Image(0).float().selfMask();
var palette = ['2166AC', 'F7F7F7', 'B2182B'];
var nlChangeMap = empty.paint({
  featureCollection: nl_result,
  color: 'mean'
});

Map.addLayer(nlChangeMap, {
  min: -9,
  max: 9,
  palette: palette
}, 'Nightlight Change Results');

Map.setCenter(0, 15, 3);
print('Minimum change:', nl_result.aggregate_min('mean'));
print('Maximum change:', nl_result.aggregate_max('mean'));


// Legend for nighttime illumination change
var legend = ui.Panel({
  style: {
    position: 'bottom-left',
    padding: '10px 15px',
    backgroundColor: 'white'
  }
});

legend.add(ui.Label({
  value: 'Nightlight Change (2000–2013)',
  style: {fontWeight: 'bold', fontSize: '14px'}
}));

function legendRow(color, label) {
  return ui.Panel({
    widgets: [
      ui.Label('', {
        backgroundColor: color,
        padding: '9px',
        margin: '0 8px 4px 0'
      }),
      ui.Label(label)
    ],
    layout: ui.Panel.Layout.Flow('horizontal')
  });
}

legend.add(legendRow('#2166AC', '-9 (Decrease)'));
legend.add(legendRow('#F7F7F7', '0 (No change)'));
legend.add(legendRow('#B2182B', '+9 (Increase)'));

Map.add(legend);

//
