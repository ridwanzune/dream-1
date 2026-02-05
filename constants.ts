
import { LayerData, ImageUrls, BuildingDetails } from './types';

export const BACKGROUND_MUSIC_URL = '/assets/sounds/nature-216798-trimmed_1_yaivbb.mp3';

export const BUILDING_INFO: Record<string, BuildingDetails> = {
  'Gym': {
    displayName: 'Health Complex',
    facilities: [
      { name: 'Gym', floor: '1st Floor', images: ['/assets/images/Gym_Gym__Copy_.jpg'] },
      { name: 'Dream Spa', floor: '1st Floor', images: ['/assets/images/Gym_Dream_spa__Copy_.jpg'] },
      { name: 'DSR Day Care', floor: '1st Floor', images: ['/assets/images/Gym_DSR_Day_care__Copy_.jpg'] },
      { name: 'Dream Shop', floor: 'Ground Floor', images: ['/assets/images/Gym_Dream_shop__Copy_.jpg'] },
      {
        name: 'Kids Indoor Game Zone', floor: 'Ground FLoor', images: [
          '/assets/images/Gym_Kids_Game_zone__Copy_.jpg',
          '/assets/images/Gym_Kids_Game_zone_2__Copy_.jpg'
        ]
      },
    ]
  },
  'Garden restaurant': {
    displayName: 'Garden Restaurant',
    facilities: [
      { name: 'Panorama Conference Hall', floor: '2nd Floor', images: ['/assets/images/Garden_Restaurant_Panorama_Meeting_Room__Copy_.jpg'] },
      { name: 'Ivory Meeting Room', floor: '1st Floor', images: ['/assets/images/Garden_Restaurant_Ivory_Meeting_room__Copy_.jpg'] },
      { name: 'Legend Meeting Room', floor: '1st Floor', images: ['/assets/images/Garden_Restaurant_Legend_Meeting_Room__Copy_.jpg'] },
      { name: 'Movie Theatre', floor: '1st Floor', images: ['/assets/images/Garden_Restaurant_Movie_Theatre__Copy_.jpg'] },
      {
        name: 'Garden Restaurant', floor: 'Ground Floor', images: [
          '/assets/images/Garden_Restaurant_Garden_Restaurant__Copy_.jpg',
          '/assets/images/Garden_Restaurant_Garden_Restaurant_2__Copy_.jpg'
        ]
      },
    ]
  },
  'Spice Restaurant': {
    displayName: 'Spice Restaurant',
    facilities: [
      { name: 'Pioneer Conference Hall', floor: '1st Floor', images: ['/assets/images/Spice_Restaurant_Pioneer_Conference_Hall__Copy_.jpg'] },
      { name: 'DSR Meeting Room', floor: '1st Floor', images: ['/assets/images/Spice_Restaurant_DSR_Meeting_Room__Copy_.jpg'] },
      {
        name: 'Spice Restaurant', floor: 'Ground Floor', images: [
          '/assets/images/Spice_Restaurant_Spice_Restaurant__Copy_.jpg',
          '/assets/images/Spice_Restaurant_Spice_Restaurant_2__Copy_.jpg'
        ]
      },
    ]
  },
  'Reception': {
    displayName: 'Reception',
    facilities: [
      {
        name: 'Reception', floor: 'Ground Floor', images: [
          '/assets/images/Reception_Reception_1__Copy_.jpg',
          '/assets/images/Reception_Reception_2__Copy_.jpg'
        ]
      },
      {
        name: 'Cafe Shop', floor: 'Ground Floor', images: [
          '/assets/images/Reception_Dream_Cafe_1__Copy_.jpg',
          '/assets/images/Reception_Dream_cafe_2__Copy_.jpg'
        ]
      },
    ]
  },
  'Big Pools Area': {
    displayName: 'Swimming Pool',
    facilities: [
      {
        name: 'Swimming pool', floor: 'Outdoor', images: [
          '/assets/images/Swimming_Pool_New_Swimming_pool__Copy_.jpg',
          '/assets/images/Swimming_Pool_New_swimming_pool_2__Copy_.jpg',
          '/assets/images/swimming pool 3.jpg',
          '/assets/images/Swimming pool 4.jpg'
        ]
      },
      { name: 'Juice Bar', floor: 'Poolside', images: ['/assets/images/Swimming_Pool_Juice_Bar__Copy_.jpg'] },
    ]
  },
  'Small Swimming': {
    displayName: 'Private Pool',
    facilities: [
      { name: 'Private Pool Area', floor: 'Outdoor', images: ['/assets/images/Small swimming.png'] }
    ]
  },
  'Boats': {
    displayName: 'Boats Area',
    facilities: [
      { name: 'Boat Station', floor: 'Waterfront', images: ['/assets/images/Boats image.png'] }
    ]
  },
  'Prayer room': {
    displayName: 'Prayer Room',
    facilities: [
      { name: 'Prayer Hall', floor: 'Ground Floor', images: ['/assets/images/prayer room.jpg', '/assets/images/Prayer_room.png'] }
    ]
  },
  'Kids playground': {
    displayName: 'Kids Playground',
    facilities: [
      { name: 'Outdoor Play Area', floor: 'Outdoor', images: ['/assets/images/kids playground.jpg', '/assets/images/Kids_playground.png'] }
    ]
  },
  'Billiard Room': {
    displayName: 'Billiard & Games',
    facilities: [
      { name: 'Pool Table Area', floor: '1st Floor', images: ['/assets/images/pool-01.jpg', '/assets/images/pool-02.jpg'] }
    ]
  },
  'Amphi theatre': {
    displayName: 'Amphi Theatre',
    facilities: [
      { name: 'Amphi Theatre', floor: 'Outdoor', images: ['/assets/images/amphi.jpg', '/assets/images/amphi1.jpg'] }
    ]
  },
  'Water villas': {
    displayName: 'Water Villas',
    facilities: [
      {
        name: 'Water Villa',
        floor: 'Overwater',
        images: [
          '/assets/images/water villa.png',
          '/assets/images/water  villa 2.jpg',
          '/assets/images/water villa 3.png'
        ]
      }
    ]
  },
  'Mud House': {
    displayName: 'Mud House',
    facilities: [
      {
        name: 'Traditional Mud House',
        floor: 'Ground Floor',
        images: [
          '/assets/images/Mud house.png',
          '/assets/images/Mud house 1.png',
          '/assets/images/mud house 3.jpg',
          '/assets/images/mud house 4.png'
        ]
      }
    ]
  },
  'Dream Island': {
    displayName: 'Dream Island',
    facilities: [
      {
        name: 'Dream Island Area',
        floor: 'Outdoor',
        images: ['/assets/images/dream island.png']
      }
    ]
  },
  'Tower Building': {
    displayName: 'Tower Building',
    facilities: [
      {
        name: 'The Tower',
        floor: 'All Floors',
        images: ['/assets/images/tower 1.png', '/assets/images/tower 2.png']
      }
    ]
  }
};

export const MAP_DIMENSIONS = {
  width: 4001,
  height: 2250,
};

export const HOVER_SOUND_URL = '/assets/sounds/click-button-131479_glstzg.mp3';

export const BACKGROUND_COLOR = '#177b61';

export const NON_INTERACTIVE_LAYER_NAMES: string[] = [
  'BG',
  'Surface',
  'Walkway',
  'Roads buggy',
  'Tree copy 56',
  'Map Ledgend',
  'Entrance',
  'Surface 2',
  'Tree 2',
];

export const BUILDING_LAYER_NAMES: string[] = [
  'Male Staff Quarters', 'Terrace', 'Gym', 'Dream villa',
  'Grand hall', 'Prayer room', 'Big Kitchen', 'Garden restaurant', 'Spice Restaurant',
  'New Kitchen', 'Split ', 'Store', 'Generator', 'owners cabin', 'Billiard Room',
  'Duplex Villa', 'Eco Cabin', 'Mud House', 'Mid House 2', 'Water villas',
  'Tower Building', 'Green Cabins', 'Laundry', 'Cow Farm', 'Female Staff Quarters',
  'Hatchery', 'Reception', 'Twin Cabin', 'Dream House', 'Dream Island', 'Common Washroom'
];

export const OTHER_FEATURES_LAYER_NAMES: string[] = [
  'Big Pools Area', 'Small Swimming', 'Boats', 'Cricket Field', 'Kids playground',
  'Amphi theatre', 'Agri  fields', 'Agri  field 2', 'Agri  field 3', 'Football Field',
  'Cycle Stand', 'Tennis Court', 'Parking 1', 'Parking 2'
];

export const TOGGLEABLE_LAYERS: { [key: string]: string } = {
  'Buildings': 'Buildings',
  'Features': 'Features',
  'Paths': 'Walkway',
  'Roads': 'Roads buggy'
};

export const CLOUDS_CONFIG = [
  { id: 1, src: '/assets/images/Cloud_PNG_Clip_Art_Image-1171819204_touawb.png', x: 500, y: 200, width: 800, height: 400, opacity: 0.8, duration: 120 },
  { id: 2, src: '/assets/images/Cloud-PNG-Cutout-Architecture-Photoshop_01_iucmoe.png', x: 1800, y: 800, width: 1000, height: 500, opacity: 0.9, duration: 90 },
  { id: 3, src: '/assets/images/Cloud_PNG_Clip_Art_Image-1171819204_touawb.png', x: 3000, y: 500, width: 900, height: 450, opacity: 0.85, duration: 150 },
  { id: 4, src: '/assets/images/Cloud-PNG-Cutout-Architecture-Photoshop_01_iucmoe.png', x: 4200, y: 1200, width: 700, height: 350, opacity: 0.75, duration: 100 },
  { id: 5, src: '/assets/images/Cloud_PNG_Clip_Art_Image-1171819204_touawb.png', x: 6000, y: 300, width: 1200, height: 600, opacity: 0.9, duration: 180 },
  { id: 6, src: '/assets/images/Cloud-PNG-Cutout-Architecture-Photoshop_01_iucmoe.png', x: 800, y: 1300, width: 800, height: 400, opacity: 0.8, duration: 130 },
  { id: 7, src: '/assets/images/Cloud_PNG_Clip_Art_Image-1171819204_touawb.png', x: 2500, y: 1500, width: 700, height: 350, opacity: 0.75, duration: 160 },
  { id: 8, src: '/assets/images/Cloud-PNG-Cutout-Architecture-Photoshop_01_iucmoe.png', x: 5500, y: 900, width: 900, height: 450, opacity: 0.85, duration: 110 },
  { id: 9, src: '/assets/images/Cloud_PNG_Clip_Art_Image-1171819204_touawb.png', x: 1500, y: 100, width: 800, height: 400, opacity: 0.8, duration: 140 },
  { id: 10, src: '/assets/images/Cloud-PNG-Cutout-Architecture-Photoshop_01_iucmoe.png', x: 3500, y: 1000, width: 1000, height: 500, opacity: 0.9, duration: 105 },
  { id: 11, src: '/assets/images/Cloud_PNG_Clip_Art_Image-1171819204_touawb.png', x: 4800, y: 1600, width: 700, height: 350, opacity: 0.75, duration: 170 },
  { id: 12, src: '/assets/images/Cloud-PNG-Cutout-Architecture-Photoshop_01_iucmoe.png', x: 100, y: 100, width: 600, height: 300, opacity: 0.8, duration: 200 },
  { id: 13, src: '/assets/images/Cloud_PNG_Clip_Art_Image-1171819204_touawb.png', x: 1200, y: 1400, width: 900, height: 450, opacity: 0.85, duration: 220 },
  { id: 14, src: '/assets/images/Cloud-PNG-Cutout-Architecture-Photoshop_01_iucmoe.png', x: 2800, y: 100, width: 700, height: 350, opacity: 0.75, duration: 190 },
  { id: 15, src: '/assets/images/Cloud_PNG_Clip_Art_Image-1171819204_touawb.png', x: 3800, y: 1800, width: 800, height: 400, opacity: 0.9, duration: 250 },
  { id: 16, src: '/assets/images/Cloud-PNG-Cutout-Architecture-Photoshop_01_iucmoe.png', x: 5000, y: 700, width: 1100, height: 550, opacity: 0.8, duration: 210 },
];

export const LAYER_DATA: LayerData[] = [
  { "index": 0, "name": "BG", "filename": "0_BG.png", "x": 0, "y": 0, "width": 4001, "height": 2250, "opacity": 255 },
  { "index": 1, "name": "Surface", "filename": "1_Surface.png", "x": 634, "y": 0, "width": 3367, "height": 2250, "opacity": 255 },
  { "index": 2, "name": "Male Staff Quarters", "filename": "2_Male_Staff_Quarters.png", "x": 2375, "y": 1275, "width": 195, "height": 114, "opacity": 255 },
  { "index": 3, "name": "Walkway", "filename": "3_Walkway.png", "x": 1551, "y": 550, "width": 1141, "height": 1326, "opacity": 255 },
  { "index": 4, "name": "Roads buggy", "filename": "4_Roads_buggy.png", "x": 1397, "y": 236, "width": 1374, "height": 1689, "opacity": 255 },
  { "index": 5, "name": "Terrace", "filename": "5_Terrace.png", "x": 1766, "y": 1233, "width": 77, "height": 77, "opacity": 255 },
  { "index": 6, "name": "Big Pools Area", "filename": "6_Big_Pools_Area.png", "x": 2030, "y": 294, "width": 219, "height": 237, "opacity": 255 },
  { "index": 7, "name": "Gym", "filename": "7_Gym.png", "x": 2013, "y": 193, "width": 225, "height": 145, "opacity": 255 },
  { "index": 8, "name": "Dream villa", "filename": "8_Dream_villa.png", "x": 2239, "y": 179, "width": 170, "height": 158, "opacity": 255 },
  { "index": 9, "name": "Grand hall", "filename": "9_Grand_hall.png", "x": 2474, "y": 190, "width": 172, "height": 130, "opacity": 255 },
  { "index": 10, "name": "Prayer room", "filename": "10_Prayer_room.png", "x": 1964, "y": 1259, "width": 108, "height": 92, "opacity": 255 },
  { "index": 11, "name": "Big Kitchen", "filename": "11_Big_Kitchen.png", "x": 2013, "y": 1020, "width": 75, "height": 89, "opacity": 255 },
  { "index": 12, "name": "Garden restaurant", "filename": "12_Garden_restaurant.png", "x": 1929, "y": 1075, "width": 122, "height": 94, "opacity": 255 },
  { "index": 13, "name": "Spice Restaurant", "filename": "13_Spice_Restaurant.png", "x": 1918, "y": 1211, "width": 122, "height": 79, "opacity": 255 },
  { "index": 14, "name": "New Kitchen", "filename": "14_New_Kitchen.png", "x": 1872, "y": 1247, "width": 103, "height": 78, "opacity": 255 },
  { "index": 15, "name": "Split ", "filename": "15_Split_.png", "x": 1794, "y": 1280, "width": 100, "height": 94, "opacity": 255 },
  { "index": 16, "name": "Store", "filename": "16_Store.png", "x": 1908, "y": 1295, "width": 96, "height": 95, "opacity": 255 },
  { "index": 17, "name": "Generator", "filename": "17_Generator.png", "x": 1839, "y": 1333, "width": 96, "height": 77, "opacity": 255 },
  { "index": 18, "name": "owners cabin", "filename": "18_owners_cabin.png", "x": 2030, "y": 823, "width": 119, "height": 101, "opacity": 255 },
  { "index": 19, "name": "Billiard Room", "filename": "19_Billiard_Room.png", "x": 1850, "y": 883, "width": 100, "height": 73, "opacity": 255 },
  { "index": 20, "name": "Small Swimming", "filename": "20_Small_Swimming.png", "x": 2138, "y": 863, "width": 159, "height": 125, "opacity": 255 },
  { "index": 21, "name": "Boats", "filename": "21_Boats.png", "x": 2042, "y": 1197, "width": 158, "height": 113, "opacity": 255 },
  { "index": 22, "name": "Entrance", "filename": "22_Gate.png", "x": 1364, "y": 1398, "width": 114, "height": 112, "opacity": 255 },
  { "index": 23, "name": "Duplex Villa", "filename": "23_Duplex_Villa.png", "x": 1590, "y": 692, "width": 141, "height": 128, "opacity": 255 },
  { "index": 24, "name": "Eco Cabin", "filename": "24_Eco_Cabin.png", "x": 1487, "y": 751, "width": 135, "height": 104, "opacity": 255 },
  { "index": 25, "name": "Mud House", "filename": "25_Mud_House.png", "x": 1479, "y": 884, "width": 121, "height": 104, "opacity": 255 },
  { "index": 26, "name": "Mid House 2", "filename": "26_Mid_House_2.png", "x": 2344, "y": 1839, "width": 121, "height": 104, "opacity": 255 },
  { "index": 27, "name": "Cricket Field", "filename": "27_Cricket_Field.png", "x": 1494, "y": 947, "width": 282, "height": 245, "opacity": 255 },
  { "index": 28, "name": "Kids playground", "filename": "28_Kids_playground.png", "x": 1725, "y": 724, "width": 181, "height": 130, "opacity": 255 },
  { "index": 29, "name": "Amphi theatre", "filename": "29_Amphi_theatre.png", "x": 2702, "y": 432, "width": 136, "height": 125, "opacity": 255 },
  { "index": 30, "name": "Water villas", "filename": "30_Water_villas.png", "x": 2239, "y": 407, "width": 239, "height": 261, "opacity": 255 },
  { "index": 31, "name": "Tower Building", "filename": "31_Tower_Building.png", "x": 1834, "y": 407, "width": 85, "height": 156, "opacity": 255 },
  { "index": 32, "name": "Green Cabins", "filename": "32_Green_Cabins.png", "x": 1958, "y": 460, "width": 403, "height": 242, "opacity": 255 },
  { "index": 33, "name": "Agri  fields", "filename": "33_Agri__fields.png", "x": 961, "y": 597, "width": 330, "height": 236, "opacity": 255 },
  { "index": 34, "name": "Agri  field 2", "filename": "34_Agri__field_2.png", "x": 2107, "y": 1737, "width": 155, "height": 112, "opacity": 255 },
  { "index": 35, "name": "Laundry", "filename": "35_Laundry.png", "x": 2195, "y": 1322, "width": 105, "height": 84, "opacity": 255 },
  { "index": 36, "name": "Cow Farm", "filename": "36_Cow_Farm.png", "x": 2344, "y": 1449, "width": 175, "height": 125, "opacity": 255 },
  { "index": 37, "name": "Female Staff Quarters", "filename": "37_Female_Staff_Quarters.png", "x": 2252, "y": 1358, "width": 86, "height": 81, "opacity": 255 },
  { "index": 38, "name": "Agri  field 3", "filename": "38_Agri__field_3.png", "x": 2191, "y": 1589, "width": 106, "height": 78, "opacity": 255 },
  { "index": 39, "name": "Hatchery", "filename": "39_Hatchery.png", "x": 2190, "y": 1384, "width": 100, "height": 75, "opacity": 255 },
  { "index": 40, "name": "Football Field", "filename": "40_Football_Field.png", "x": 1484, "y": 1322, "width": 261, "height": 232, "opacity": 255 },
  { "index": 42, "name": "Dream House", "filename": "42_Layer_8.png", "x": 2186, "y": 1868, "width": 111, "height": 101, "opacity": 255 },
  { "index": 43, "name": "Reception", "filename": "43_Reception.png", "x": 1431, "y": 1257, "width": 106, "height": 86, "opacity": 255 },
  { "index": 44, "name": "Twin Cabin", "filename": "44_Twin_Cabin.png", "x": 1727, "y": 1299, "width": 88, "height": 56, "opacity": 255 },
  { "index": 45, "name": "Cycle Stand", "filename": "45_Cycle.png", "x": 1414, "y": 1140, "width": 103, "height": 93, "opacity": 255 },
  { "index": 46, "name": "Map Ledgend", "filename": "46_Map_Ledgend.png", "x": 3103, "y": 277, "width": 718, "height": 160, "opacity": 255 },
  { "index": 48, "name": "Tree copy 56", "filename": "48_Tree_copy_56.png", "x": 799, "y": 158, "width": 2212, "height": 1908, "opacity": 255 },
  { "index": 49, "name": "Dream Island", "filename": "Dream_Island.png", "x": 2333, "y": 1839, "width": 136, "height": 142, "opacity": 255 },
  { "index": 54, "name": "Common Washroom", "filename": "Washroom.png", "x": 1360, "y": 1156, "width": 61, "height": 56, "opacity": 255 },
  { "index": 51, "name": "Tennis Court", "filename": "Tennis_Court.png", "x": 1622, "y": 874, "width": 163, "height": 96, "opacity": 255 },
  { "index": 52, "name": "Parking 1", "filename": "Parking_1_.png", "x": 1278, "y": 1020, "width": 201, "height": 164, "opacity": 255 },
  { "index": 53, "name": "Parking 2", "filename": "Parking_2.png", "x": 1201, "y": 1153, "width": 205, "height": 225, "opacity": 255 },
  { "index": 55, "name": "Surface 2", "filename": "Surface_2.png", "x": 753, "y": -3, "width": 3042, "height": 2110, "opacity": 255 },
  { "index": 56, "name": "Tree 2", "filename": "Tree_2.png", "x": 716, "y": -3, "width": 2343, "height": 2021, "opacity": 255 }
];

export const IMAGE_URLS: ImageUrls = {
  "BG": "/assets/images/BG.png",
  "Prayer_room": "/assets/images/Prayer_room.png",
  "Big_Kitchen": "/assets/images/jtzbpisf6idpzrvsfghk.png",
  "Garden_restaurant": "/assets/images/smopkmfkjekxdidnjm18.png",
  "Spice_Restaurant": "/assets/images/Spice_Restaurant.png",
  "New_Kitchen": "/assets/images/New_Kitchen.png",
  "Split_": "/assets/images/Split_.png",
  "Store": "/assets/images/Store.png",
  "Generator": "/assets/images/Generator.png",
  "owners_cabin": "/assets/images/owners_cabin.png",
  "Billiard_Room": "/assets/images/Billiard_Room.png",
  "Surface": "/assets/images/gv2chzcvztewkppvh4mk.png",
  "Small_Swimming": "/assets/images/Small_Swimming.png",
  "Boats": "/assets/images/Boats.png",
  "Entrance": "/assets/images/Gate.png",
  "Duplex_Villa": "/assets/images/Duplex_Villa.png",
  "Eco_Cabin": "/assets/images/Eco_Cabin.png",
  "Mud_House": "/assets/images/Mud_House.png",
  "Mid_House_2": "/assets/images/Mid_House_2.png",
  "Cricket_Field": "/assets/images/akjmaefjez21ts8uus7e.png",
  "Kids_playground": "/assets/images/Kids_playground.png",
  "Amphi_theatre": "/assets/images/CD2-DSR-2020_0045_Amphi-Theatre_aeibml.png",
  "Male_Staff_Quarters": "/assets/images/Male_Staff_Quarters.png",
  "Water_villas": "/assets/images/Water_villas.png",
  "Tower_Building": "/assets/images/Tower_Building.png",
  "Green_Cabins": "/assets/images/Green_Cabins.png",
  "Agri__fields": "/assets/images/Agri__fields.png",
  "Agri__field_2": "/assets/images/Agri__field_2.png",
  "Laundry": "/assets/images/Laundry.png",
  "Cow_Farm": "/assets/images/Cow_Farm.png",
  "Female_Staff_Quarters": "/assets/images/Female_Staff_Quarters.png",
  "Agri__field_3": "/assets/images/Agri__field_3.png",
  "Hatchery": "/assets/images/Hatchery.png",
  "Walkway": "/assets/images/a7j7t6x3dtzctgjy4xkb.png",
  "Football_Field": "/assets/images/leqnxvvwgsnstyrhf5ho.png",
  "Dream_House": "/assets/images/vc00g1eaeqqv78yryvda.png",
  "Reception": "/assets/images/Reception.png",
  "Twin_Cabin": "/assets/images/Twin_Cabin.png",
  "Cycle_Stand": "/assets/images/Cycle.png",
  "Map_Ledgend": "/assets/images/Map_Ledgend.png",
  "Logo": "/assets/images/Logo.png",
  "Tree_copy_56": "/assets/images/ssthstq58zrffxqfjoin.png",
  "Roads_buggy": "/assets/images/svai4eblsueizeutzgrn.png",
  "Terrace": "/assets/images/Terrace.png",
  "Big_Pools_Area": "/assets/images/Big_Pools_Area.png",
  "Gym": "/assets/images/Gym.png",
  "Dream_villa": "/assets/images/Dream_villa.png",
  "Grand_hall": "/assets/images/Grand_hall.png",
  "Dream_Island": "/assets/images/iw18ayzwis63dpisoknq.png",
  "Common_Washroom": "/assets/images/gmqlhaopkpq6xf54dkti.png",
  "Tennis_Court": "/assets/images/dpyhyoy0k4rczt6uztet.png",
  "Parking_1": "/assets/images/Parking_1__yui2kf.png",
  "Parking_2": "/assets/images/Parking_2_whbw3x.png",
  "Surface_2": "/assets/images/Surface_2_ozgny9.png",
  "Tree_2": "/assets/images/Tree_2_ce2mtr.png"
};
