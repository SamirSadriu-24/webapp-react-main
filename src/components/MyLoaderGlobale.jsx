

const MyLoaderGlobale = () => {
    const { loading } = useLoader();
    if (!loading) return null;
    return (
    <div class="spinner-border text-danger" role="status">
        <span class="sr-only">Loading...</span>
    </div>
    )
}

export default MyLoaderGlobale