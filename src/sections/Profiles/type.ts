export type Profile = {
  image: string
  alt: string
  title: string
  text: string
  detail: string
}

export type ProfileModalProps = {
  profile: Profile
  onClose: () => void
}
