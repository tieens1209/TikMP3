import { Request, Response } from 'express';
import { downloadAndConvert } from '../services/converterService';
import { getTikTokMp4 } from '../services/tiktokService';

export const convertMp4ToMp3 = async (req: Request, res: Response) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'Thiếu link TikTok' });

  try {
    const mp4Url = await getTikTokMp4(url);
    console.log('mp4Url:', mp4Url);
    const mp3Path = await downloadAndConvert(mp4Url);
    res.download(mp3Path, 'tiktok.mp3', () => {
      require('fs').unlinkSync(mp3Path);
    });
  } catch (err) {
    console.error('Lỗi convert:', err);
    res.status(500).json({ error: 'Chuyển đổi thất bại', detail: err instanceof Error ? err.message : err });
  }
};