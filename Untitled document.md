FretVision

See it in action  
(Demo embedding)

Motivation:  
Playing guitar is not easy, but learning guitar is even harder. While tablature and video tutorials have existed for a long time, wrapping ones head around the instrument is a daunting and frustrating task, especially for the beginner. What FretVision aimed to solve was this difficulty between learning material and actual playing. FretVision hopes to allow the guitar player to directly visualize and map the notes they play on the instrument to a visualization of the fretboard, making it easier and faster to read tabs or understand what one is playing.

Approach:  
FretVision takes the general system proposed by Anne-Marie Burns and Marcelo M. Wanderley In their paper “COMPUTER VISION METHOD FOR GUITARIST FINGERING RETRIEVAL” and adapts it for the needs of the project. The pipeline can be broken down into a couple key steps.

Pre-Processing Pipeline:

Capture Frame \-\> Extract string and fret features \-\> Generate mapping

Real-Time Pipeline:

Capture Frame \-\> Convert to usable color space \-\> Mask fingers \-\> Detect Fingertip \-\> Calculate note from relative position with respect to the pre-processed mapping

Results:

While the system is quite constrained, and can’t be used outside of controlled environments. FretVision was able to accomplish a working note detection system purely from visual data. Note and pitch detection is almost always solved with digital signal processing. However, the guitar is not like many other instruments, in that there are multiple locations in which you can play one note. Visual detection potentially allows for more accurate tablature, and a better understanding of the guitar player analyzed. 

Struggles/Limitations:

FretVision has a decent bit of constraints as previously mentioned. Namely, the need for a dark background, and the inability to detect multiple notes played in unison. While developing FretVision many struggles were encountered. Firstly, differentiating between string and fret information is much more difficult than one would expect. Strings and frets are not made the same from guitar to guitar. Shadows tend to mangle string information, and some fretboards make deciphering this info difficult as well. Secondly, Multiple finger detection was far too difficult to implement. Initially, FretVision used a hand estimation algorithm that guessed where the fingers would be given a hand. However, when playing, most of the hand is occluded, meaning the hand estimation goes out the window. Because of this, FretVision assumes a single finger, and estimates one fingertip.  
