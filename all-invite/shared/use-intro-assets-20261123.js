// Let the media element own its URL and range requests throughout the opening.
// Replacing src with a Blob after first-frame readiness can abort a guest's tap.
export function useIntroAssets(React, videoRefs, imageSources) {
    const {
        useEffect,
        useState
    } = React
    const [state, setState] = useState({
        progress: 70,
        ready: false,
        error: false
    })
    const [attempt, setAttempt] = useState(0)
    const imageKey = JSON.stringify(imageSources)
    const videoCount = videoRefs.length
    useEffect(() => {
        let active = true,
            fallbackAllowed = false
        const cleanups = [],
            images = [],
            entries = []
        const publish = () => {
            if (!active || !entries.length) return
            const ready = fallbackAllowed || entries.every(entry => entry.ready)
            const error = !ready && entries.some(entry => entry.error)
            const count = entries.filter(entry => entry.ready).length
            setState({
                ready,
                error,
                progress: ready ? 100 : Math.min(99, 70 + count / entries.length * 29)
            })
        }
        for (const ref of videoRefs) {
            const video = ref.current
            if (!video) continue
            const entry = {
                ready: false,
                error: false
            }
            entries.push(entry)
            const decoded = () => {
                if (!active || video.error || video.readyState < 2 || !video.videoWidth) return
                entry.ready = true;
                entry.error = false;
                publish()
            }
            const failed = () => {
                if (active) {
                    entry.error = true;
                    publish()
                }
            }
            for (const type of ['loadeddata', 'canplay', 'canplaythrough']) video.addEventListener(type, decoded)
            video.addEventListener('error', failed)
            cleanups.push(() => {
                for (const type of ['loadeddata', 'canplay', 'canplaythrough']) video.removeEventListener(type, decoded)
                video.removeEventListener('error', failed)
            })
            // Do not restart a stream that the shared initial-media loader already began.
            video.preload = 'auto'
            if (video.paused && (video.networkState === HTMLMediaElement.NETWORK_EMPTY || (attempt > 0 && video.error))) video.load()
            decoded()
        }
        for (const src of JSON.parse(imageKey)) {
            const entry = {
                ready: false,
                error: false
            }
            entries.push(entry)
            const image = new Image()
            images.push(image)
            image.onload = async () => {
                try {
                    await image.decode()
                } catch {
                    if (!image.naturalWidth) {
                        entry.error = true;
                        publish();
                        return
                    }
                }
                if (active) {
                    entry.ready = true;
                    entry.error = false;
                    publish()
                }
            }
            image.onerror = () => {
                if (active) {
                    entry.error = true;
                    publish()
                }
            }
            image.src = src
        }
        const remaining = Math.max(0, (window.__lsInitialMediaStart ?? performance.now()) + 8000 - performance.now())
        const fallbackTimer = setTimeout(() => {
            fallbackAllowed = true;
            publish()
        }, remaining)
        publish()
        return () => {
            active = false
            clearTimeout(fallbackTimer)
            cleanups.forEach(remove => remove())
            images.forEach(image => {
                image.onload = null;
                image.onerror = null
            })
        }
    }, [imageKey, videoCount, attempt])
    return { ...state,
        retry: () => setAttempt(value => value + 1)
    }
}