// Write your code here
import {useState} from 'react'
import {
  UnlockContainer,
  UnlockImage,
  UnlockText,
  UnlockButton,
} from './styledComponents'

const Unlock = () => {
  const [isLocked, setIsLocked] = useState(true)

  const onToggleLock = () => {
    setIsLocked(prevState => !prevState)
  }

  const imageUrl = isLocked
    ? 'https://assets.ccbp.in/frontend/hooks/lock-img.png'
    : 'https://assets.ccbp.in/frontend/hooks/unlock-img.png'
  
  const imageAlt = isLocked ? 'lock' : 'unlock'
  const displayText = isLocked ? 'Your Device is Locked' : 'Your Device is Unlocked'
  const buttonText = isLocked ? 'Unlock' : 'Lock'

  return (
    <UnlockContainer>
      <UnlockImage src={imageUrl} alt={imageAlt} />
      <UnlockText>{displayText}</UnlockText>
      <UnlockButton type="button" onClick={onToggleLock}>
        {buttonText}
      </UnlockButton>
    </UnlockContainer>
  )
}

export default Unlock