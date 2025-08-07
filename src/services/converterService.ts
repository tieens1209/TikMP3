import axios from 'axios';
import fs from 'fs';
import ffmpeg from 'fluent-ffmpeg';
const ffmpegPath = require('ffmpeg-static');
import path from 'path';

ffmpeg.setFfmpegPath(ffmpegPath);

export const downloadAndConvert = async (videoUrl: string): Promise<string> => {
  const videoPath = path.join(__dirname, '../../temp/video.mp4');
  const mp3Path = path.join(__dirname, '../../temp/audio.mp3');

  // Tạo thư mục temp nếu chưa có
  if (!fs.existsSync(path.dirname(videoPath))) {
    fs.mkdirSync(path.dirname(videoPath), { recursive: true });
  }

  // Tải video
  const response = await axios.get(videoUrl, { responseType: 'stream' });
  const writer = fs.createWriteStream(videoPath);
  await new Promise((resolve, reject) => {
    response.data.pipe(writer);
    writer.on('finish', () => resolve(undefined));
    writer.on('error', reject);
  });

  // Chuyển sang mp3
  await new Promise((resolve, reject) => {
    ffmpeg(videoPath)
      .toFormat('mp3')
      .on('end', resolve)
      .on('error', reject)
      .save(mp3Path);
  });

  fs.unlinkSync(videoPath); // Xóa file mp4 sau khi chuyển đổi
  return mp3Path;
};