type Track = {
  title: string;
  src: string;
  subtitle?: string;
  scene?: 'day' | 'night';
  /** 仅用于播放前显示时长，播放后以音频元数据为准。 */
  seconds?: number;
};

export const tracks: Track[] = [
  {
    title: '风过山丘',
    src: '/music/sunny-hills.mp3',
    subtitle: '木吉他与电钢琴',
    scene: 'day',
    seconds: 102,
  },
  {
    title: '月下溪流',
    src: '/music/starry-night.mp3',
    subtitle: '钢琴与合成器',
    scene: 'night',
    seconds: 112,
  },
];
