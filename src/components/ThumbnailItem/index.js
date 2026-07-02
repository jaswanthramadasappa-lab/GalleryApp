import './index.css'

const ThumbnailItem = props => {
  const {imageDetails, isActive, changeImage} = props
  const {id, thumbnailUrl, thumbnailAltText} = imageDetails

  const onClickThumbnail = () => {
    changeImage(id)
  }

  const activeClass = isActive ? 'active-thumbnail' : ''

  return (
    <li className="thumbnail-item">
      <button className="thumbnail-button" onClick={onClickThumbnail}>
        <img
          src={thumbnailUrl}
          alt={thumbnailAltText}
          className={`thumbnail ${activeClass}`}
        />
      </button>
    </li>
  )
}

export default ThumbnailItem
