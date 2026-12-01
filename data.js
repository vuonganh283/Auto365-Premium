var APP_DATA = {
  "scenes": [
    {
      "id": "0-cng-ca-hng",
      "name": "Cổng cửa hàng",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1750,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.4984228968736968,
          "pitch": 0.23984723316408108,
          "rotation": 0,
          "target": "1-phng-thi-cng"
        },
        {
          "yaw": 0.45616350477356704,
          "pitch": 0.24266916694462992,
          "rotation": 0,
          "target": "4-phng-khch-gia"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-phng-thi-cng",
      "name": "Phòng thi công",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1750,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.01444535705758554,
          "pitch": 0.25716144417960507,
          "rotation": 0,
          "target": "2-phng-thi-cng"
        },
        {
          "yaw": -3.13593296858064,
          "pitch": 0.5797816042783897,
          "rotation": 0,
          "target": "0-cng-ca-hng"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-phng-thi-cng",
      "name": "Phòng thi công",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1750,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.010080773787178643,
          "pitch": 0.2294959116260138,
          "rotation": 0,
          "target": "1-phng-thi-cng"
        },
        {
          "yaw": -1.582467029050509,
          "pitch": 0.4376880128148599,
          "rotation": 0,
          "target": "3-phng-khch"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-phng-khch",
      "name": "Phòng khách",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1750,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.34520201157058494,
          "pitch": 0.4992043451904955,
          "rotation": 0,
          "target": "4-phng-khch-gia"
        },
        {
          "yaw": -0.09984734220327596,
          "pitch": 0.2831066016420518,
          "rotation": 0,
          "target": "5-cng-ca-hng-bui-ti"
        },
        {
          "yaw": 2.086417643745537,
          "pitch": 0.5741510613796894,
          "rotation": 0,
          "target": "2-phng-thi-cng"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-phng-khch-gia",
      "name": "Phòng khách giữa",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1750,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.9321160806628441,
          "pitch": 0.32981471500860593,
          "rotation": 0,
          "target": "3-phng-khch"
        },
        {
          "yaw": -1.2961453290442186,
          "pitch": 0.46297701385214296,
          "rotation": 0,
          "target": "5-cng-ca-hng-bui-ti"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-cng-ca-hng-bui-ti",
      "name": "Cổng cửa hàng (buổi tối)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1750,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
