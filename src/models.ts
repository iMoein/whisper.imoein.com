// Synced from Whisper Local v2.7.0 (built-in + Resources/Models.json).
export type ModelFile={name:string;size:number;sha:string;url:string};
export type Model={id:string;name:string;title:string;size:number;sha:string;group:string;license:string;source:string;sourceURL:string;files:ModelFile[];transfer:number;requiresSetup:boolean};
export const models:Model[] = [
  {
    "id": "small",
    "name": "ggml-small-q5_1.bin",
    "title": "Small Q5",
    "size": 190085487,
    "sha": "ae85e4a935d7a567bd102fe55afc16bb595bdb618e11b2fc7591bc08120411bb",
    "group": "general",
    "license": "MIT",
    "source": "ggerganov/whisper.cpp",
    "sourceURL": "https://huggingface.co/ggerganov/whisper.cpp",
    "files": [
      {
        "name": "ggml-small-q5_1.bin",
        "size": 190085487,
        "sha": "ae85e4a935d7a567bd102fe55afc16bb595bdb618e11b2fc7591bc08120411bb",
        "url": "https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-small-q5_1.bin"
      }
    ],
    "transfer": 190085487,
    "requiresSetup": false
  },
  {
    "id": "turbo",
    "name": "ggml-large-v3-turbo-q5_0.bin",
    "title": "Large V3 Turbo Q5",
    "size": 574041195,
    "sha": "394221709cd5ad1f40c46e6031ca61bce88931e6e088c188294c6d5a55ffa7e2",
    "group": "general",
    "license": "MIT",
    "source": "ggerganov/whisper.cpp",
    "sourceURL": "https://huggingface.co/ggerganov/whisper.cpp",
    "files": [
      {
        "name": "ggml-large-v3-turbo-q5_0.bin",
        "size": 574041195,
        "sha": "394221709cd5ad1f40c46e6031ca61bce88931e6e088c188294c6d5a55ffa7e2",
        "url": "https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo-q5_0.bin"
      }
    ],
    "transfer": 574041195,
    "requiresSetup": false
  },
  {
    "id": "large",
    "name": "ggml-large-v3.bin",
    "title": "Large V3 Full",
    "size": 3095033483,
    "sha": "64d182b440b98d5203c4f9bd541544d84c605196c4f7b845dfa11fb23594d1e2",
    "group": "general",
    "license": "MIT",
    "source": "ggerganov/whisper.cpp",
    "sourceURL": "https://huggingface.co/ggerganov/whisper.cpp",
    "files": [
      {
        "name": "ggml-large-v3.bin",
        "size": 3095033483,
        "sha": "64d182b440b98d5203c4f9bd541544d84c605196c4f7b845dfa11fb23594d1e2",
        "url": "https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3.bin"
      }
    ],
    "transfer": 3095033483,
    "requiresSetup": false
  },
  {
    "id": "persian-v4-fp16",
    "name": "ggml-persian-v3-turbo.bin",
    "title": "Persian V3 Turbo V4 FP16",
    "size": 1624555275,
    "sha": "5bdb38e5d99b1a7157bad6483f88e31b57d8bf650c4b572a89c3c3ce264d8795",
    "group": "persian",
    "license": "cc-by-4.0",
    "source": "givia/whisper-large-v3-turbo-persian",
    "sourceURL": "https://huggingface.co/givia/whisper-large-v3-turbo-persian",
    "files": [
      {
        "name": "ggml-persian-v3-turbo.bin",
        "size": 1624555275,
        "sha": "5bdb38e5d99b1a7157bad6483f88e31b57d8bf650c4b572a89c3c3ce264d8795",
        "url": "https://huggingface.co/givia/whisper-large-v3-turbo-persian/resolve/e4eb3838adffe41f05f357a3f6eb8193130b6793/ggml-persian-v3-turbo.bin"
      }
    ],
    "transfer": 1624555275,
    "requiresSetup": false
  },
  {
    "id": "persian-v4-q5",
    "name": "ggml-persian-v3-turbo-v4-q5_0.bin",
    "title": "Persian V3 Turbo V4 Q5",
    "size": 574041195,
    "sha": "0dcb5dd4dfd2850febd7e6af0f1966e0d0ba6cdc79700b3ec4816b854f3e7d07",
    "group": "persian",
    "license": "CC BY 4.0",
    "source": "givia/whisper-large-v3-turbo-persian (local Q5_0)",
    "sourceURL": "https://huggingface.co/givia/whisper-large-v3-turbo-persian",
    "files": [
      {
        "name": "ggml-persian-v3-turbo.bin",
        "size": 1624555275,
        "sha": "5bdb38e5d99b1a7157bad6483f88e31b57d8bf650c4b572a89c3c3ce264d8795",
        "url": "https://huggingface.co/givia/whisper-large-v3-turbo-persian/resolve/e4eb3838adffe41f05f357a3f6eb8193130b6793/ggml-persian-v3-turbo.bin"
      }
    ],
    "transfer": 1624555275,
    "requiresSetup": true
  },
  {
    "id": "persian-legacy-q5",
    "name": "ggml-large-v3-turbo-persian-q5_0.bin",
    "title": "Persian V3 Turbo Q5 (legacy)",
    "size": 574041195,
    "sha": "d832fe5cd81c756bc1962765cff4a33cacde00a7701809837875245870b6d5a8",
    "group": "persian",
    "license": "cc-by-4.0",
    "source": "pejmans21/whisper-large-v3-turbo-persian-ggml",
    "sourceURL": "https://huggingface.co/pejmans21/whisper-large-v3-turbo-persian-ggml",
    "files": [
      {
        "name": "ggml-large-v3-turbo-persian-q5_0.bin",
        "size": 574041195,
        "sha": "d832fe5cd81c756bc1962765cff4a33cacde00a7701809837875245870b6d5a8",
        "url": "https://huggingface.co/pejmans21/whisper-large-v3-turbo-persian-ggml/resolve/28739ad1094c007d67fc7e2276b1e9b709d58e2d/ggml-large-v3-turbo-persian-q5_0.bin"
      }
    ],
    "transfer": 574041195,
    "requiresSetup": false
  },
  {
    "id": "taraneh-wbase-fp16",
    "name": "ggml-taraneh-wbase-fp16.bin",
    "title": "Taraneh WBase FP16",
    "size": 147951465,
    "sha": "f855e9937d55b1b3e2beaad92cd080e0435e940b5ffb0ecd7365eba75c5fb658",
    "group": "persian",
    "license": "mit",
    "source": "areffarhadi/Taraneh-WBase",
    "sourceURL": "https://huggingface.co/areffarhadi/Taraneh-WBase",
    "files": [
      {
        "name": "model.safetensors",
        "size": 290403936,
        "sha": "fd823b15a47d6b84d7f7d7c22c7fb4c14281b1d0cf51b72b7c45b0e4b536ab6b",
        "url": "https://huggingface.co/areffarhadi/Taraneh-WBase/resolve/8fdba9ee5b7cd82537f7c86dc86cdf3cdfaaeef2/model.safetensors"
      }
    ],
    "transfer": 290403936,
    "requiresSetup": true
  },
  {
    "id": "taraneh-wmedium-fp16",
    "name": "ggml-taraneh-wmedium-fp16.bin",
    "title": "Taraneh WMedium FP16",
    "size": 1533763059,
    "sha": "435802e98a11702f818f96fc8e195e63bc9791f665d5ba816ce81300ecd3b142",
    "group": "persian",
    "license": "mit",
    "source": "areffarhadi/Taraneh-WMedium",
    "sourceURL": "https://huggingface.co/areffarhadi/Taraneh-WMedium",
    "files": [
      {
        "name": "model.safetensors",
        "size": 3055544304,
        "sha": "a2344effe6b1b228f9052158965c3b4048ae176afbb485a09d0179d75adb9835",
        "url": "https://huggingface.co/areffarhadi/Taraneh-WMedium/resolve/09b6de55ecb64bb450360dbd30a7d3d88d08165b/model.safetensors"
      }
    ],
    "transfer": 3055544304,
    "requiresSetup": true
  },
  {
    "id": "taraneh-wlarge-fp16",
    "name": "ggml-taraneh-wlarge-fp16.bin",
    "title": "Taraneh WLarge FP16",
    "size": 3095033483,
    "sha": "b5024754b6ddbdb2c66dbcb81d1f6924deef040f507f60ef77fd3c828c9215d0",
    "group": "persian",
    "license": "mit",
    "source": "areffarhadi/Taraneh-WLarge",
    "sourceURL": "https://huggingface.co/areffarhadi/Taraneh-WLarge",
    "files": [
      {
        "name": "model-00001-of-00002.safetensors",
        "size": 4993448880,
        "sha": "19cf9ebd66d7307ab04fd766bd7bc706830919a109911f2234809563539d9747",
        "url": "https://huggingface.co/areffarhadi/Taraneh-WLarge/resolve/876da71621f711fbd41e63310c166614caef0b31/model-00001-of-00002.safetensors"
      },
      {
        "name": "model-00002-of-00002.safetensors",
        "size": 1180663192,
        "sha": "8416ede7e55692f0bf5adb7357f2d8eaee49e08d150120944ea19aafbb552303",
        "url": "https://huggingface.co/areffarhadi/Taraneh-WLarge/resolve/876da71621f711fbd41e63310c166614caef0b31/model-00002-of-00002.safetensors"
      }
    ],
    "transfer": 6174112072,
    "requiresSetup": true
  }
];
