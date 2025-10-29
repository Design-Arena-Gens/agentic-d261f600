import { useState } from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const [error, setError] = useState('');

  const generateVideo = async () => {
    setLoading(true);
    setError('');
    setVideoUrl('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: 'Doraemon the blue robot cat sitting together with Chota Bheem the brave Indian boy, both friends smiling and sitting on grass, cartoon style animation, high quality, detailed',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate video');
      }

      setVideoUrl(data.video);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Doraemon & Chota Bheem Video Generator</title>
        <meta name="description" content="Generate AI video of Doraemon sitting with Chota Bheem" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>
          Doraemon & Chota Bheem Video Generator
        </h1>

        <p className={styles.description}>
          Create an AI-generated video of Doraemon sitting with Chota Bheem
        </p>

        <div className={styles.buttonContainer}>
          <button
            onClick={generateVideo}
            disabled={loading}
            className={styles.button}
          >
            {loading ? 'Generating Video...' : 'Generate Video'}
          </button>
        </div>

        {loading && (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>This may take 1-2 minutes. Please wait...</p>
          </div>
        )}

        {error && (
          <div className={styles.error}>
            <p>Error: {error}</p>
          </div>
        )}

        {videoUrl && (
          <div className={styles.videoContainer}>
            <h2>Your Video is Ready!</h2>
            <video
              src={videoUrl}
              controls
              autoPlay
              loop
              className={styles.video}
            >
              Your browser does not support the video tag.
            </video>
            <a
              href={videoUrl}
              download="doraemon-chota-bheem.mp4"
              className={styles.downloadButton}
            >
              Download Video
            </a>
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        <p>Powered by AI Video Generation</p>
      </footer>
    </div>
  );
}
