export const GalleryCard = ({data}) => {

    return (
        <div>

            <div>
                <img src={data.urls.small} alt={data.alt_description} />
            </div>

            <p>{data.alt_description}</p>
            <a href={data.links.html} target="_blank">{data.links.html}</a>

        </div>

    )


}