# TikTok MP4 to MP3 Converter

This project is a web application that allows users to convert TikTok MP4 video links into MP3 audio files. 

## Features

- Input a TikTok MP4 link.
- Convert the video to MP3 format.
- Download the converted MP3 file.

## Project Structure

```
tiktok-mp4-to-mp3
├── src
│   ├── app.ts
│   ├── controllers
│   │   └── convertController.ts
│   ├── routes
│   │   └── convertRoutes.ts
│   ├── services
│   │   └── converterService.ts
│   └── types
│       └── index.ts
├── public
│   ├── index.html
│   └── styles.css
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd tiktok-mp4-to-mp3
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Start the application:
   ```
   npm start
   ```
2. Open your web browser and go to `http://localhost:3000`.
3. Enter the TikTok MP4 link in the input field and click on the convert button to download the MP3 file.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes. 

## License

This project is licensed under the MIT License.