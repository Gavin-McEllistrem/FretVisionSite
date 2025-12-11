import './App.css'
import demoVideo from './assets/guitar_vision_demo.mp4'

function App() {
  return (
    <div className="container">
      <header className="header">
        <h1 className="title">FretVision</h1>
        <p className="subtitle">Computer Vision for Guitarist Fingering Retrieval</p>
      </header>

      <section className="demo-section">
        <h2 className="section-title">See it in action</h2>
        <div className="video-container">
          <video controls>
            <source src={demoVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>

      <section className="content-section">
        <h2>Motivation</h2>
        <p>
          Playing guitar is not easy, but learning guitar is even harder. While tablature and video tutorials have existed for a long time,
          wrapping ones head around the instrument is a daunting and frustrating task, especially for the beginner. What FretVision aimed to
          solve was this difficulty between learning material and actual playing. FretVision hopes to allow the guitar player to directly
          visualize and map the notes they play on the instrument to a visualization of the fretboard, making it easier and faster to read
          tabs or understand what one is playing.
        </p>
      </section>

      <section className="content-section">
        <h2>Approach</h2>
        <p>
          FretVision takes the general system proposed by Anne-Marie Burns and Marcelo M. Wanderley in their paper
          <a
            href="https://www.researchgate.net/publication/291820683_Computer_Vision_Methods_for_Guitarist_Left-Hand_Fingering_Recognition"
            target="_blank"
            rel="noopener noreferrer"
            className="highlight paper-link"
          >
            "COMPUTER VISION METHOD FOR GUITARIST FINGERING RETRIEVAL"
          </a> and adapts it for the needs of the project.
          The pipeline can be broken down into a couple key steps.
        </p>

        <div className="pipeline">
          <h3>Pre-Processing Pipeline:</h3>
          <div className="flowchart">
            <div className="flow-step">
              <div className="step-box">Capture Frame</div>
              <div className="arrow">↓</div>
            </div>
            <div className="flow-step">
              <div className="step-box">Extract String & Fret Features</div>
              <div className="arrow">↓</div>
            </div>
            <div className="flow-step">
              <div className="step-box final">Generate Mapping</div>
            </div>
          </div>
        </div>

        <div className="pipeline">
          <h3>Real-Time Pipeline:</h3>
          <div className="flowchart">
            <div className="flow-step">
              <div className="step-box">Capture Frame</div>
              <div className="arrow">↓</div>
            </div>
            <div className="flow-step">
              <div className="step-box">Convert to Usable Color Space</div>
              <div className="arrow">↓</div>
            </div>
            <div className="flow-step">
              <div className="step-box">Mask Fingers</div>
              <div className="arrow">↓</div>
            </div>
            <div className="flow-step">
              <div className="step-box">Detect Fingertip</div>
              <div className="arrow">↓</div>
            </div>
            <div className="flow-step">
              <div className="step-box final">Calculate Note Position</div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2>Results</h2>
        <p>
          While the system is quite constrained, and can't be used outside of controlled environments, FretVision was able to accomplish a
          working note detection system purely from visual data. Note and pitch detection is almost always solved with digital signal processing.
          However, the guitar is not like many other instruments, in that there are multiple locations in which you can play one note. Visual
          detection potentially allows for more accurate tablature, and a better understanding of the guitar player analyzed.
        </p>
      </section>

      <section className="content-section">
        <h2>Struggles/Limitations</h2>
        <p>
          FretVision has a decent bit of constraints as previously mentioned. Namely, the need for a dark background, and the inability to
          detect multiple notes played in unison. While developing FretVision many struggles were encountered. Firstly, differentiating between
          string and fret information is much more difficult than one would expect. Strings and frets are not made the same from guitar to guitar.
          Shadows tend to mangle string information, and some fretboards make deciphering this info difficult as well.
        </p>
        <p>
          Secondly, Multiple finger detection was far too difficult to implement. Initially, FretVision used a hand estimation algorithm that
          guessed where the fingers would be given a hand. However, when playing, most of the hand is occluded, meaning the hand estimation goes
          out the window. Because of this, FretVision assumes a single finger, and estimates one fingertip.
        </p>
      </section>

      <footer className="footer">
        <p>FretVision - A Computer Vision Project for Guitar Learning</p>
      </footer>
    </div>
  )
}

export default App
