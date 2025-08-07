import axios from 'axios';

export const getTikTokMp4 = async (tiktokUrl: string): Promise<string> => {
  const response = await axios.get('https://tiktok-video-no-watermark2.p.rapidapi.com/', {
    params: { url: tiktokUrl },
    headers: {
      'X-RapidAPI-Key': 'dff80d2018msh1ca3de8022ff4edp1f8643jsn47cf10df7138',
      'X-RapidAPI-Host': 'tiktok-video-no-watermark2.p.rapidapi.com'
    }
  });
  console.log('API response:', response.data);
  if (!response.data || !response.data.data || !response.data.data.play) {
    throw new Error('Không lấy được link mp4 từ API');
  }
  return response.data.data.play;
};