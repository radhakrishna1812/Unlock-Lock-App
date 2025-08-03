// Style your elements here
import styled from 'styled-components'

export const UnlockContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #161617;
  padding: 20px;
`

export const UnlockImage = styled.img`
  width: 150px;
  height: 150px;
  margin-bottom: 30px;
`

export const UnlockText = styled.p`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 20px;
  font-weight: 500;
  margin-bottom: 30px;
  text-align: center;
`

export const UnlockButton = styled.button`
  background-color: #06b6d4;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #0891b2;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px #e2e8f0;
  }
`