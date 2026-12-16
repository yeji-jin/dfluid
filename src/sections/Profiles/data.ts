import type { Profile } from '@/src/sections/Profiles/type'
import first from '@/assets/profile-1.png'
import second from '@/assets/profile-2.png'
import third from '@/assets/profile-3.png'

export const profileData: Profile[] = [
  {
    image: first,
    alt: 'Portrait of a smiling woman outdoors',
    detail:
      'I look for soft light and quiet expressions. When I photograph someone outdoors, I start in the shade and let the leaves behind them catch the light. A short walk often leads to a more relaxed portrait.',
    title: 'Sed ut perspiciatis',
    text: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem.',
  },
  {
    image: second,
    alt: 'Side profile of a man with a short beard',
    detail:
      'My favourite way to explore a city is to follow a single street. I photograph the changing lines of its buildings, then return at dusk to see how the windows and shadows reshape the scene.',
    title: 'Lorem ipsum dolor',
    text: 'Amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis.',
  },
  {
    image: third,
    alt: 'An orange and white cat with its paws raised',
    detail:
      'For a pet portrait, I bring the camera down to eye level and wait. A patch of sunlight, a familiar blanket and the pause just before a stretch are often all the scene needs.',
    title: 'Nemo enim ipsam',
    text: 'Consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor.',
  },
]
