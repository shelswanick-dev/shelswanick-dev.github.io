export const projectdata = {
    /* projecid: [
        {
            type: "head_title_description",
            value: "aaaaa"
        },
        {
            type: "page_heading",
            value: "aaaaa"
        },
        {
            type: "video_large",
            value: "aaaaa"
        },
        {
            type: "project_summary_copy",
            value: "aaaaa"
        },
        {
            type: "inline_summary_title",
            value: "aaaaa"
        },
        {
            type: "project_summary_copy",
            value: "aaaaa"
        },
    ], */
    entomology: [
        {
            type: "head_title_description",
            value: "Escape Room - Entomology"
        },
        {
            type: "page_heading",
            value: "An Escape Room in an Ant Colony"
        },
        {
            type: "video_large",
            value: "/assets/visual/escaperoom/entom.mp4"
        },
        {
            type: "project_summary_copy",
            value: "This project was an adaptation of our previous escape room project, with the environments, opening story, ending events, and much of the main content modified to follow a story about exploring an ant colony and protecting it from parasitic rove beetles."
        },
        {
            type: "inline_summary_title",
            value: "Big ants!!"
        },
        {
            type: "project_summary_copy",
            value: "The experience featured giant ants surrounding the player’s ship (the ants were normal, the player was actually very tiny), as well as those ants’ frequent parasite, rove beetles. The rove beetles reproduce the pheromones that the ants use to identify each other, letting it blend in and steal food without contributing to the colony."
        },
        {
            type: "inline_summary_title",
            value: "Spitting acid"
        },
        {
            type: "project_summary_copy",
            value: "The end of the experience pits the players against a horde of rove beetles as they collapse upon a newly exposed breeding area full of the colony’s eggs. The beetles approach the eggs to eat them, and stop to spit acid at the players if attacked. The beetles approach using a custom AI director that finds a reasonable nearby space for a beetle to move into when it’s attacked, so that it can fire its acid without standing in the way of other beetles. It also conducts all the currently aggressive beetles to stagger their shots up to a maximum number of projectiles per second for the whole horde."
        },
        {
            type: "img",
            value: "/assets/visual/escaperoom/vrx.png"
        },
        {
            type: "inline_summary_title",
            value: "Challenging hardware, with incomplete support"
        },
        {
            type: "project_summary_copy",
            value: "This experience was built to run on the hardware that the client happened to have: the short lived Lenovo ThinkReality VRX headset, which launched and was discontinued long before this project. This hardware was weaker in our experience than its closest relative at the time, the Quest 2, and a wide range of rendering bugs and memory usage issues turned out to be quirks of that model or compatibility issues with that headset and unity. The documentation and debugging tools for the headset were sparse and in many cases out of date. Narrowing down possibilities, inferring undocumented changes, and diagnosing visual oddities for this project was certainly a fun challenge."
        },
    ],
    afib: [
        {
            type: "head_title_description",
            value: "Medical Device Training Sim - Arrhythmia"
        },
        {
            type: "page_heading",
            value: "Training Simulation, Practice Tool"
        },
        {
            type: "project_summary_copy",
            value: "This project was a detailed and high-fidelity simulation for training on the use of a proprietary medical device for surgical treatment of arrhythmia."
        },
        {
            type: "video_large",
            value: "/assets/visual/afib/afibfull.mp4"
        },
        {
            type: "inline_summary_title",
            value: "An intricate training simulation"
        },
        {
            type: "project_summary_copy",
            value: "This project was an interactive simulation of a unique proprietary surgical device, used in the treatment of arrhythmias with minimal invasiveness. A catheter is inserted into a vein in the leg, and threaded all the way up into the inside of the heart. then, a Cryogenic balloon emerges from the tip of the catheter, is inflated freezing nitrogen, and pressed against the spasming heart tissue in order to stop its spasming. Maneuvering the catheter inside the heart requires great precision and care. The app simulates its behavior accurately enough to provide useful training and practice, in addition to rehearsing the steps necessary to setup the device and operate the interface that controls the balloon."
        },
        {
            type: "img",
            value: "/assets/visual/afib/controls1.gif"
        },
        {
            type: "inline_summary_title",
            value: "Smart touch controls"
        }, 
        {
            type: "project_summary_copy",
            value: "The device has many moving parts that must be pressed, pulled, twisted, and steadied. In many cases this is a two-handed maneuver. Providing controls that emulated this well involved designing and implementing complex reasoning about multi-touch interactions, and using that to drive a sophisticated device rig."
        },
        {
            type: "img",
            value: "/assets/visual/afib/balloon.gif"
        },
        {
            type: "inline_summary_title",
            value: "A unique physics simulation"
        }, 
        {
            type: "project_summary_copy",
            value: "Positioning the balloon inside the heart, in some cases, requires taking advantage of the elasticity of the catheter body, sliding a springy guiding wire along the tissue surface, or even sling-shotting the tip across a gap. Simulating this meant developing a sophisticated ‘elastic rod’ physics simulation that could reliably account for collisions along the shift and edges, bend and maintain compressed spring tension when appropriate, and incorporate momentum to facilitate slingshot maneuvers. This meant borrowing from recent research publications about elastic rod sims, translating those methods into unity, and applying novel constraints to the system to properly limit the motion according to the vein that contains the catheter.\nThe resulting system, despite being fully dynamic, was resistant to unexpected behavior and resembled the real life behavior enough to be useful training."
        },
        {
            type: "inline_summary_title",
            value: "Softbody physics"
        }, 
        {
            type: "project_summary_copy",
            value: "The cryo balloon itself was an additional challenge. It needed to inflate and deflate, which would normally entail a simple blendshape - but because it needs to dynamically compress and shift to fit within aorta walls for most maneuvers, this balloon required a proper cloth or fluid sim.\nWe used a unity extension called Obi Softbody for this. Proper implementation meant fine-tuned understanding of the bounded fluid sim’s relevant physical constants, and the corresponding properties of the real-life balloon. It was necessarily non-deterministic, and making it resistant to occasionally errant physical behavior meant a significant amount of testing and tuning, as well as the implementation of a range of failsafe recovery behaviors that could rewind the sim and then catch it up within the same frame."
        },
    ],
    uveitis: [
        {
            type: "head_title_description",
            value: "Patient Journey - Uveitis"
        },
        {
            type: "page_heading",
            value: "Education & Empathy for Uveitis Patients"
        },
        {
            type: "project_summary_copy",
            value: "A detailed exploration of the patient journey for individuals diagnosed with uveitis, the mechanism of the disease, and the impact on their daily lives."
        },
        {
            type: "video_large",
            value: "/assets/visual/uveitis/uvoverview.mp4"
        },
        {
            type: "inline_summary_title",
            value: "Simulating Deteriorated Visual Acuity in VR"
        },
        {
            type: "project_summary_copy",
            value: "Developed a flexible post-process shader with several built-in features and variants  to simulate various kinds and degrees of hindered visual acuity. The shader included:</p>\\n<ul>\\n<li>depth of field to simulate eye focus that could adjust the blurriness at near and far ranges, to simulatee nearsightedness or farsightedness</li>\\n<li>a highly performant screen blur with a radius significantly greater than traditional blur efffects, in order to produce poor-acuity effects that were genuinely disruptive the same way actual corresponding eye diseases are. </li>\\n<li>the capacity to concentrate blur quality toward the center of the screen and mask out the effect at the edges, to save on performance cost in VR, similar to fixed-foveated rendering techniques.</li>\\n<li>variants for affecting only opaque objects, including some or all transparents, being itself transparent or opaque, and accomodating stencils, to provide support for many different rendering contexts and performance constraints</li>\\n<li>provided a variant whose tuneable properties were represented in terms of actual eye acuity measurements, in order to accurately represent the visual acuity patients represented in the rest of the experience.</li><ul>"
        },
        {
            type: "video_large",
            value: "/assets/visual/uveitis/snellen.mp4"
        },
        {
            type: "inline_summary_title",
            value: "An Approximately Accurate Snellen Chart in VR"
        }, 
        {
            type: "project_summary_copy",
            value: "Used the aforementioned visual acuity shader to produce a simulated Snellen Chart that could accurately reflect users’ real-life snellen scores. This means that if a user would be able to see up to the sixth line of the chart in real life, they would be able to see up to the sixth line in the digital version. \\n\\nThis involved converting real-life eye ‘resolution’ into the comparable stereoscopic rendering resolution, and fitting the effective acuity of the stereo rendered effect to a set of visual acuity measurements gathered from coworkers, friends, and some clients- and a significant amount of testing! \\n\\nThere are a few fundamental limitations to this, due to the natura of modern VR technology, so unfortunately this can't be accurate enough to be used in actual diagnosis. <i>see find link to talk about focal distance problem</i>"
        },
        {
            type: "video_large",
            value: "/assets/visual/uveitis/birdwatch.mp4"
        },
        {
            type: "inline_summary_title",
            value: "A Bird-Watching Game"
        }, 
        {
            type: "project_summary_copy",
            value: "We utilized the visual acuity effect to portray the difficulty experienced by patients when bird-watching, including a forest made of modified speedtree assets for greater performance, a simulated polaroid camera with tuneable focal length, and a handful of birds that fly between a collection of branches in view and perch."
        },
        {
            type: "video_large",
            value: "/assets/visual/uveitis/atv.mp4"
        },
        {
            type: "inline_summary_title",
            value: "An ATV Ride"
        }, 
        {
            type: "project_summary_copy",
            value: "Utilized the visual acuity effect to portray the difficulty experienced by patients when riding an ATV, including a steering ATV confined to a determined track, a very performance-thrifty forest and river environment, and the pov character’s son who evades and eventually speeds up out of view of the distressed and visually impaired parent.\nDue to the speed of the ATV, the track needed to cover a huge area, which meant a ton of terrain and foliage within view. Speedtree assets ended up being far too heavy for real-time performance, so we ended up rendering significantly simplified trees using GPU instancing. but because GPU instancing"
        },
    ],
    wc: [
        {
            type: "head_title_description",
            value: "Watercolor Animatic"
        },
        {
            type: "page_heading",
            value: "A workflow and set of shaders for stylized animatics"
        },
        {
            type: "project_summary_copy",
            value: "This was a set of shaders and related scripting that I built to produce animated watercolor-splash animatics. It got used several times in different projects and iterations. This example comes from the <a href=\"/assets/projects/migraines.html\">migraines project.</a>\n\nThis project involved creating animated watercolor sequences to accompany narration about patients’ struggles with their respective diseases."
        },
        {
            type: "video_large",
            value: "/assets/visual/migraines/wcanimatic.mp4"
        },
        {
            type: "inline_summary_title",
            value: "Simulating Deteriorated Visual Acuity in VR"
        },
        {
            type: "project_summary_copy",
            value: "In our pursuit of this visual stlye, we measured the performance of a number of competing options for method of building the effect. the easiest in terms of editing would have been playing the sequences as video, but mobile gpus like the oculus quest can only display one video at a time without seizing up. Image sequences were easy to produce and had acceptable performance, but had an unnacceptable memory footprint. Our favorite solution ended up being compositing the watercolor splashes with the paintings at runtime, using static paintings masked in by grayscaled watercolor splashe flipbook animations, animated using custom shader math to map UVs over a multiple spritesheets."
        },
        {
            type: "video_large",
            value: "/assets/visual/migraines/watercolor2.mp4"
        },
        {
            type: "inline_summary_title",
            value: "An Approximately Accurate Snellen Chart in VR"
        }, 
        {
            type: "project_summary_copy",
            value: "While the watercolor splash pattern consisted of a few spritesheet sequences for different splash patterns, we found that the resolution loss from containing all the frames on a single sheet was unnacceptable. We kept a higher resolution per frame by spreading the each splash animation onto multiple high resolution mask textures, and sampling from each in a specific order. This wasn't something that built-in flipbook features in Amplify Shader Editor or Shader Graph could do, so we implemented a <b>custom reusable flipbook node for ASE</b> that accepted multiple spritesheets. Using multiple high-resolution spritesheet textures for each splash animation had a significant memory cost, which, while still much better than that of videos and image sequences, added up quickly for full scenes using the effect. We manage to cut the memory usage down to just a quarter by combining four sheets at a time into one using the R,G,B,A channels of the output texture for one of the original textures each, and updating our custom flipbooking accordingly.\n\nThere were a number of different use cases that utilized this effect, and many had animated and flipbooked elements in addition to the water-color spash reveal. The result was a beautiful effect that allowed us to transform still images into dynamic, visually engaging scenes, without too much work."
        }
    ],
    salessim: [
        {
            type: "head_title_description",
            value: "Sales Simulator"
        },
        {
            type: "page_heading",
            value: "A practice tool for pharma sales representatives"
        },
        {
            type: "project_summary_copy",
            value: "This project was practice and training tool intended for sales representatives bringing pharmaceutical products to medical professionals. It featured a series of highly interactive dialogues with doctors and patients about a fictional product."
        },
        {
            type: "video_large",
            value: "/assets/visual/salessim/salessim.mp4"
        },
        {
            type: "inline_summary_title",
            value: "A useful training tool for notoriously difficult-to-train work"
        },
        {
            type: "project_summary_copy",
            value: "Our intended audience needed to be experts in the medical subject matter, in the symptoms and diseases their products are intended to treat, and in the concerns of the patients and the doctors who would be involved in adopting the medicines and devices they advocate for. They also need to be empathetic, personable, persuasive. It’s not easy to get good practice with this kind of work before going out into the field. Thus, the sales simulator was needed. We crafted a breadth and depth of dialogues hilighting likely questions, concerns, and challenges that users might need to respond to in their work, to provide better training."
        },
        {
            type: "inline_summary_title",
            value: "Voice-Controlled Dialogue"
        },
        {
            type: "project_summary_copy",
            value: "Users interacted with the dialogues primarily through voice, using speech recognition and a smart system to match user input to the most similar available dialogue option. We also monitored speech speed and volume among other details to help users practice speaking intelligibly and calmly. The system provided a consistent input method that mirrored the experience of a real conversation to provide the best training possible."
        },
        {
            type: "inline_summary_title",
            value: "Natural Animation"
        },
        {
            type: "project_summary_copy",
            value: "We assembled a substantial library of animations for body language and facial expressions, and paired this with accurate live lip-syncing. These were directed by an animation controller that responded to the state of the conversation, the interlocuter's patience, the user's volume and speech haste, and more, to make sure the interlocutors felt not uncanny, but natural."
        },
        {
            type: "inline_summary_title",
            value: "Augmented Reality Door Portals"
        },
        {
            type: "project_summary_copy",
            value: "The conversations were initiated by placing doors in augmented reality and stepping through. Users started conversations at the beginning, experiencing the whole interaction as seamlessly as real life, to help further reduce the disparity between the simulated practice and the real thing. This effect combined with the performance cost of AR tracking and the presence of realistic-looking characters meant that everything asset and shader in this app needed to be extremely optimized to maintain that seamlessness."
        },
        {
            type: "inline_summary_title",
            value: "Before the Time of Chatbots"
        },
        {
            type: "project_summary_copy",
            value: "In these wild days of 2026, the future was yesterday and talking machines are normal. This was NOT the case when we made this project, and I believe we accomplished a lot with handwritten dialogue. While modern LLMs can provide astonishingly natural-feeling conversation, the technologies limitations has significant implications for this app's use case and similar use cases. <a href=\"projects/project.html?projectid=salessim\">Check out Procedure Assistant to see how we take advantage of LLM's strengths while managing its flaws</a>"
        },
    ],
    merz: [
        {
            type: "head_title_description",
            value: "Injectable Procedures"
        },
        {
            type: "page_heading",
            value: "Procedure Training - Injectables"
        },
        {
            type: "project_summary_copy",
            value: "A training application detailing injectable procedures and relevant anatomy"
        },
        {
            type: "video_large",
            value: "/assets/visual/merz/merz.mp4"
        },
        {
            type: "inline_summary_title",
            value: "Thorough Information and Realistic Practice"
        },
        {
            type: "project_summary_copy",
            value: "This project provided detailed information and training for the correct application of a suite of cosmetic injections. This included an exploration of all the relevant bones, muscles, nerves, and vessels of the facial anatomy, a simplified demo of all the useful markings used in a typical procedure, and interactive practice for several different injection techniques requiring different timing and motion."
        },
        {
            type: "inline_summary_title",
            value: "A Challenging Rendering Scenario"
        },
        {
            type: "project_summary_copy",
            value: "One of the challenges we faced was the many layers of competing transparency in the facial anatomy exploration. The veins, vessels, muscles, and skin all needed to b capable of fading in and out while being woven through each other and intersecting. This meant that typical depth-sorting wasn’t viable. To solve this, I built a custom render pipeline with separate stages for each component of the anatomy, and multiple compositing modes to be switched between depending on the current anatomy view."
        },
        {
            type: "video_large",
            value: "/assets/visual/merz/merzsmalltrim.mp4"
        },
        {
            type: "inline_summary_title",
            value: "Two Camera Perspectives With One Camera"
        },
        {
            type: "project_summary_copy",
            value: "Another interesting challenge from this project was the inset view shown during the injections. The head model and the anatomy it contains was already very expensive to render, and the inset needed to contain additional highly detailed cross sections of skin layers and injection fluids. The traditional method for inset windows uses a two-camera setup, which entails significant overhead on mobile gpus, putting us well over our render budget and causing noticeable frame drops. We solved this by rendering both the head and the inset contents in the same camera, in the same space, and using the inset window area as a lense that hid one and revealed the other."
        },
        {
            type: "img",
            value: "/assets/visual/merz/inset.gif",
            alt: "a cropped view of the 'inset window' showing a cross section of skin"
        },
    ],
    gastro: [
        {
            type: "head_title_description",
            value: "8thwall - Gastro"
        },
        {
            type: "page_heading",
            value: "This project featured several AR modules built into a larger web-based experience that aimed to teach about the symptoms and causes of gastric diseases."
        },
        {
            type: "video_large",
            value: "/assets/visual/gastro/WEBAR.mp4"
        },
        {
            type: "inline_summary_title",
            value: "8thwall"
        },
        {
            type: "project_summary_copy",
            value: "At the time, the primary means of creating with AR was using ARKit or AR core to make mobile apps, or ARFoundation through Unity to build it once and port to both. There were a few options for building web-based AR experiences that ran in the browser and didn’t need to be downloaded to run. 8thwall’s tracking was much better than its competitors at the time, so when we realized we needed to build a web AR experience, we went about converting some of our previous AR work into 8thwall.\n\n8thwall refers to a few things. First, it’s an extension of three.js that connects to a user’s camera feed and performs AR tracking - image detection, surface detection, world-based positioning, smart recovery from lost tracking data due to lag or frame drops. 8thwall also refers the the service that provides hosting and analytics for 8thwall projects, with potentially shared ownership and collaboration with multiple developers in an org. 8thwall has a web-based code editor and AR previewer built into its project view on the site, and projects that choose to use 8thwall’s cloud hosting are able to be worked on entirely through this interface. It should be noted that this does not include a 3d editor like one would be used to in unity this and many differences made the conversion of work from unity to 8thwall less than convenient."
        },
        {
            type: "inline_summary_title",
            value: "8frame"
        },
        {
            type: "project_summary_copy",
            value: "normally, 3d graphics and interactivity in three.js are done entirely using javascript in code. There exists a package called A-frame which allows 3d scenes in three.js to be built in a much more convenient xml format. 8thwall built a fork of aframe with 8thwall built into the underlying three.js and 8thwall components added to the aframe library. This package is called 8frame. There is a 3d editor that allows aframe scenes to be edited in a format that much better resembles a typical standalone editor like unity. However, this editor is not normally compatible with 8frame."
        },
        {
            type: "img",
            value: "/assets/visual/escaperoom/vrx.png"
        },
        {
            type: "inline_summary_title",
            value: "Making a custom 8frame Editor"
        },
        {
            type: "project_summary_copy",
            value: "In order to speed up our development in 8frame, I made a modified version of the Aframe editor, adding support for 8frame components and adding controls for simulating AR tracking and motion input. The additional support for the editor was compartmentalized to be easily excluded when deploying the project for actual AR use."
        },
        {
            type: "inline_summary_title",
            value: "An unusual asset pipeline for webAR"
        },
        {
            type: "project_summary_copy",
            value: "There was a lot of content for this project, split into several distinct chapters with a number of challenging visuals including unfolding storybook pages,portal windows into intestinal tunnels, animated characters, and a three.js adaptation of <a href=\"/assets/projects/watercoloranimatic.html\">the watercolor animatic effect.</a> Many of these involved using less-standard model features that blender's incpomplete-at-the-time GLTF exporter did not fully support. I wrote a number of post-processing scripts and custom shaders to fix and optimize these models for use in the webAR environment, for specific use cases."
        },
        {
            type: "inline_summary_title",
            value: "Integrating the experience into a larger web-based project"
        },
        {
            type: "project_summary_copy",
            value: "After developing the 8frame experience, we needed to integrate it into a larger web-based project containing a volume of education and e-training content traversing many individual web pages on a site. The pages each chapter of this experience lived on were able to receive context from the surrounding experience to modify the AR content and behavior, and sent back analytics and interaction data to the large system."
        },
    ],
    arthritis: [
        {
            type: "head_title_description",
            value: "Patient Journey - Arthritis"
        },
        {
            type: "page_heading",
            value: "Patient Journey - Arthritis"
        },
        {
            type: "page_heading",
            value: "This experience focused on a type of arthritis that stiffens and deforms the fingers joints, causing a great deal of pain and difficulty with basic tasks."
        },
        {
            type: "video_large",
            value: "/assets/visual/arthritis/RAPSAmod.mp4"
        },
        {
            type: "inline_summary_title",
            value: "8thwall"
        },
        {
            type: "project_summary_copy",
            value: "At the time, the primary means of creating with AR was using ARKit or AR core to make mobile apps, or ARFoundation through Unity to build it once and port to both. There were a few options for building web-based AR experiences that ran in the browser and didn’t need to be downloaded to run. 8thwall’s tracking was much better than its competitors at the time, so when we realized we needed to build a web AR experience, we went about converting some of our previous AR work into 8thwall."
        },
        {
            type: "inline_summary_title",
            value: "Kayak game"
        },
        {
            type: "project_summary_copy",
            value: "The first scene follows the patient during one of their frequent kayaking trips on a lake. The kayak controls using natural hand movement similar to real life. The hands can shift their grip along the shaft of the paddle and twist to match the forearm orientation of the user’s real arms. The kayak is steered just like a real kayak, responding appropriately to typical rowing motions, drifting with momentum, and stirring up splashes and ripples as the user disturbs the water.\n\nThe user’s virtual hands shift into swollen and deformed arthritis-stricken hands later into the trip, impeding control of the paddle and activating a number of haptic and visual depictions of pain or aching.\n\nThe water was built from scratch, at a time when the only available water shaders that worked in VR weren’t performant enough for our use case. Quite a few compromises were made to get this running cleanly in stereoscopic rendering. Better-looking implementations are easier to find these days, but we were very happy with the result at the time!\n\nIt was a pleasure to revisit VR kayaking for this project. in 2019, shortly after I’d graduated and started working at Tipping Point Media, I and a few other Drexel students were chosen to showcase our VR kayaking game at GDC, in an event hilighting a number of exciting recent student projects. It was a fun trip and treasured opportunity. That kayaking game was the very first thing I ever made in VR, and while there are plenty of kayaking games available in VR today, we could not find any others at the time that we made it. I had an awesome time developing my ideas about VR controls for that demo, and greatly enjoyed remixing them for this new project a few years later."
        },
        {
            type: "inline_summary_title",
            value: "Mixing pancake batter"
        },
        {
            type: "project_summary_copy",
            value: "The next scene featured the same patient struggling to mix pancake batter later in their kitchen. This featured a fun shader depicting a powdery mix turning into a smooth liquid batter while the user stirs. The stirring activity followed the users hand motion and orientation while they moved it in a circle around the bowl, resisting non-circular movement, providing haptic feedback that reflected how fast the user was stirring the mix. Later in the activity, as before, the user’s hands shift to their diseased state, causing the mix to slow and resist movement more, the haptics to become sporadic and stronger, and triggering visual and audible indications of pain. Fun fact: the mix spoon is functionally a one-handed kayak paddle. The two elements share a modular VR pole-handling system that we ended getting a lot of use out of over the following years."
        },
        {
            type: "inline_summary_title",
            value: "Difficulty playing basketball"
        },
        {
            type: "project_summary_copy",
            value: "The next scene depicted a patient playing basketball before their arthritis flares up and inhibits their ability to shoot. Players were able to do a natural basketball shooting motion in VR, with the ball returning itself to their hand after each shot. <i>I imagine this sounds like a relatively simple minigame, but I cannot possibly overstate how amusingly complicated this gets due to the huge range of motion behaviors players exhibit for the same shooting interaction when holding a VR controller.</i> There's a certain unavoidable ambiguity about what the correct motion is, leading most implementations to result in some players almost always missing and experiencing unintended frustration. The final version of this minigame was tested with a wide variety of players, and actually adapted its strategy to match the observed shooting behavior of the current user!"
        },
        {
            type: "inline_summary_title",
            value: "Impaired gaming"
        },
        {
            type: "project_summary_copy",
            value: "Another scene centered on a patient unable to comfortably use a video game controller. The player struggles to manipulate buttons and the swelling and deformation of their hands increases over time as they attempt to play. This prominently involved a complex animation controller that responded to the Oculus Rift's touch-presence feature in addition to button presses, allowing the virtual hands to accurately reflect the user's physical hand state, as well as modified versions and constraints for the deformed and swollen versions of the hands. This animation system was built modularly and eventually expanded upon in the <a href=\"assets/projects/vrck.html\">VRCK VR interaction toolkit.</a>"
        },
        {
            type: "inline_summary_title",
            value: "Disease mechanism and biology overview"
        },
        {
            type: "project_summary_copy",
            value: "The second half of the experience gave a comprehensive overview of the causes of the disease, including the specific proteins and chemical signals that combine to produce the inflammatory response characteristic of arthritis, as well as a speculative look at potential therapeutic interventions at the chemical signaling and molecular level. Users played a matching quiz minigame based on this information, and finally played a shooting-gallery minigame where they targeted and eliminated the culpable molecules from inside the cell."
        },
    ],
    migraines: [
        {
            type: "head_title_description",
            value: "Patient Journey - Vision and Migraines"
        },
        {
            type: "page_heading",
            value: "Patient Journey - Vision and Migraines"
        },
        {
            type: "project_summary_copy",
            value: "While similar to our work about <a href=\"uveitis.html\">Uveitis</a>, this project featured a range of different diseases, visual symptoms, and patient stories."
        },
        {
            type: "inline_summary_title",
            value: "When vision problems interfere with daily life"
        },
        {
            type: "project_summary_copy",
            value: "The eye diseases and symptoms we looked at involved vision that struggles with focusing at different focal distances,with distinguishing details up close, and with seeing clearly in the dark. We utilized my previous work with simulated visual acuity to demonstrate these symtoms in new scenarios that each involved their own challenges to develop, depicting different challenges experienced in the daily lives of the patients."
        },
        {
            type: "video_large",
            value: "/assets/visual/migraines/leftturn.mp4"
        },
        {
            type: "inline_summary_title",
            value: "Driving with photophobia and nearsightedness"
        },
        {
            type: "project_summary_copy",
            value: "We utilized our visual acuity effect to portray the difficulty experienced by patients when driving, in this case with combination of astigmatism, nearsightedness, and photophobia. The additional windshield to view the effect through and its overlap with acuity effect created an significant performance challenge, which required creating a special windshield shader that worked in tandem with the screen effect to optimize rendering done within the overlapping area."
        },
        {
            type: "inline_summary_title",
            value: "A driving simulation with unusual constraints"
        },
        {
            type: "project_summary_copy",
            value: "The driving experience featured a physically realistic driving simulation, with some exaggerated tilting and vignetteing to reduce user nausea, and generous steering and breaking to account for the perceived difference between vr controllers and a real steering wheel. the driving simulation had additional to constraints to not just bound the user spatially, but automatically and smoothly correct their trajectory along walls."
        },
        {
            type: "video_large",
            value: "/assets/visual/migraines/rockwallclimb.mp4"
        },
        {
            type: "inline_summary_title",
            value: "A patient struggling at their climbing gym</i>"
        },
        {
            type: "project_summary_copy",
            value: "We used the visual acuity effect again to portray the difficulty experienced by a patient when climbing, including a number of unique effects to simulate a particular patients difficulty with migraines and hand pain. This experience featured actively dimming color perception, double vision, and several symptoms of migraines."
        },
        {
            type: "inline_summary_title",
            value: "Baking impeded by difficulty reading</i>"
        },
        {
            type: "project_summary_copy",
            value: "We used the visual acuity effect once more, this time to portray the difficulty experienced by patients when cooking, including a step-by-step baking acivity, a VR interaction involving pouring milk from one vessel into another, stirring a mixing bowl, and struggling to read measurement markings due to impaired vision. This patient had similar symptoms to the previous, but due to some quirks with reading at close range in VR, it ended up being worthwhile to retune the effects to make it harder to read measurements and labels, in order to depict the intended difficulty."
        },
    ],
    escaperoom: [
        {
            type: "head_title_description",
            value: "Escape Room"
        },
        {
            type: "page_heading",
            value: "A flexible and reusable Escape Room design"
        },
        {
            type: "project_summary_copy",
            value: "We designed an 'escape room' that delivered and quizzed players on specific medical knowledge. This page addresses the technical aspects of the first version, but we built it with the intention of making a framework for producing future escape room experiences for different topics and scenarios. This project was also originally built for multiple people together in the same physical space, connecting them to the same game instance so they could complete an escape room together."
        },
        {
            type: "video_large",
            value: "/assets/visual/escaperoom/escaperoomtrim.mp4"
        },
        {
            type: "inline_summary_title",
            value: "Considerations for spotty wifi"
        },
        {
            type: "project_summary_copy",
            value: "The original version of this app was built using Photon Unity Networking, using a local server instance on a private network. The venue in question had a pretty unreliable connection, so we took extra care to make sure the app could gracefully recover from desyncs and disconnects."
        },
        // {
        //     type: "video_large",
        //     value: "/assets/visual/escaperoom/escaperoomscenes.mp4"
        // },
        {
            type: "inline_summary_title",
            value: "A multiplayer experience built with connection stability in mind"
        },
        {
            type: "project_summary_copy",
            value: "We planned the experience form the beginning to divide the experience into segments, and mark each step in story with states that the network could synchronize. if anyone desynced, missed a checkpoint due to connections dropping, disconnected entirely, or got somewhere faster than the group, the whole game state would be able to gracefully catch everyone up."
        },
        {
            type: "inline_summary_title",
            value: "Optimizing"
        },
        {
            type: "project_summary_copy",
            value: "The experience traverses many different locations on the player’s ship and outside it, all of which involved heavy assets full of biological materials, overdraw, layers of transparency, reflective metals, and so on. The original experience was built for the original Oculus Quest, which entailed a tight constraint on how much we could load into memory at one time, even aside from the challenge of rendering it all performantly. We carefully divided the experience into sections, positioned occluding walls and doors, and separated many sections in the ship by a short elevator ride. With these measures we were able to manually show and hide many of the most expensive elements, and even position most of the content in the same place in the world, significantly simplifying much of the scripting and animation along the way."
        },
        {
            type: "video_large",
            value: "/assets/visual/escaperoom/tunnel.mp4"
        },
        {
            type: "inline_summary_title",
            value: "Shlorping through a blood vessel wall"
        },
        {
            type: "project_summary_copy",
            value: "One of my favorite effects from this project was the moment when the player’s ship vessel pushes through the wall of a blood vessel and out into a wider muscle tissue environment filled with lots of different cells, one of which they eventually crash into. This moment that they went through the wall made extensive use of my custom SDF shader library and Amplify Shader Editor nodes integrating it. I constructed an SDF field describing the shape of the ship, and the wall culled its pixels inside that field, while shifting color, bumps, and reflectivity close to the surface of the field, giving the impression of a flexible surface pressing against something that’s squeezing through it. at the same time, the exterior of the ship gained a temporary extra hull with red cellular structure that stretched in the direction of motion during the experience, giving the illusion that the vessel wall had a significant thickness that the ship was seeing in cross section. Many of the particles inside and the outside of the vessel temporarily had their velocities shifted around the area, and lighting was tuned down and then back up to the outside lighting over the duration of the passage. It was a very fun effect to work on with a lot of crafty tricks involved in getting it working. I haven’t been able to locate footage of it sadly, but if i do, i’ll suurely to include it here."
        },
        {
            type: "inline_summary_title",
            value: "The nausea management"
        },
        {
            type: "project_summary_copy",
            value: "As I’ve alluded to above, part of this experience involves actual or simulated motion of the players and their ship over large distances in digital space. There is also a crash landing, with the whole ship turning over on its side, everything shaking, some sharp bumps, and a sudden stop. This is, of course, a nausea risk in VR. We managed to completely eliminate any reports of nausea in our testing by using a combination of timed haptic feedback, temporary tunnel visioning, and the addition of a number of relatively-stationary point of reference objects in the environment. Every experience requires different solutions when it runs into this sort of problem, and we built everything with the future addition of many such possibilities in mind, which made it no trouble at all."
        },
    ],
    vrck: [
       {
            type: "head_title_description",
            value: "VR framework"
        },
        {
            type: "page_heading",
            value: "A set of reusable components for VR experiences"
        },
        {
            type: "img",
            value: "/assets/visual/vrck/assets/visual/vrck/vrck.jpg"
        },
        {
            type: "project_summary_copy",
            value: "Way back before mobile VR was even a thing, and before OpenVR and Oculus's SDKs were more developed, and before Unity had its XR Interaction Toolkit, we built an internal VR framework that allowed us to quickly and easily build VR experiences with better polish around a number of common weaknesses we found in most VR work at the time. We used and extended this framework across many progress over the following seven or so years, tuning it to the work. The following is a broad overview of its features, leaving out plenty of miscellaneous details and features, and the many variations and extensions we made for the various projects we applied it to."
        }, 
        {
            type: "inline_summary_title",
            value: "Smooth Transitions"
        },
        {
            type: "project_summary_copy",
            value: "In nearly every VR game and app I've played (at least at the time we built this and for several years after), the game loading between scenes came with terribly jarring second of a stuttering, followed by a pitch-black pause and a spinning hourglass icon, before finally enterring the next scene with a second of freezing before things got moving again.\n\nWhile the relatively high memory usage of VR apps and the not amazing load times of mobile VR processors can contribute, The primary reason for this is a consequence of keeping head tracking/motion tracking active while the transition is occurring. Most games load scenes with some stuttering, but it isn't an issue because the user doesn't expect to have control for a moment after causing a scene change. In VR though, head tracking fails during that moment, and your view stops following your head. Even after fading to black, artifacts from Application Spacewarp (an Oculus feature that attempts to hide dropped frames by reprojecting the previous frame according to new head orientations) can become harshly visible. Another factor that extends the time that this issue spends visible is the long startup time of a new camera after destroying the old one for a scene change.\n\nTo deal with this, we built a system that manages a smoother unloading process, fading completely to black, unloading assets in pieces, and then preserving the player's camera during the loading of the next scene. The app waits to fade back in from black until everything is done loading and head tracking is working again, ensuring that there is never a visible stutter."
        }, 
        {
            type: "inline_summary_title",
            value: "Portable rigs and staging"
        },
        {
            type: "project_summary_copy",
            value: "In a VR project with many different scenes, one of the most common sources of headaches and bugs is managing the many different rigs and attached controllers and interacting tools, and UI elements.(By rig, i mean the player's VR components in the scene as a group, consisting of the tracking area, the camera, the tracked positions of the head and controllers, and a number of other related elements and pieces that can vary between platforms. This excludes interactable objects in the world that aren't attached to the player.) Often, different scenes would have different specific interactions expected, and thus require different functional elements attached to the rig. Often, artistic details about the player's hands or the UI attached to their rig, or the tools they might weild, are changed and might get updated in one scene and stay outdated in another. Often, bugs and edge cases would arise from the players picking up objects or UI elements becoming active while attached to the rig before a scene change, and objects would either be brought along or left behind unexpectedly.\n\nWe addressed these and many more issues by building a system that cleanly and reliably compartmentalizes all the pieces of a rig that should be the same across scenes and those that should be free to change. Scenes would have a proxy rig that mirrored the structure of the main rig, and interactive components and tools would be attached to the proxy during scene editing. All components would be aware of whether they are intended to stay in the original scene or be brought along with scene changes, and at runtime, the system would adjust things or create connections accordingly, to make sure everything behaves predictably and as intended.\n\nAs a result of this organizing and modularizing of the rig, we were also able to add many convenient tools for tweaking the visual and functional details of sccene changes, as well as some very helpful management of various rig and rig component presets and prefabs. I cannot overstate how much time this aspect of the vr framework has saved me over the years!"
        },
        {
            type: "inline_summary_title",
            value: "Interactable objects and better grabbing"
        },
        {
            type: "project_summary_copy",
            value: "While most VR frameworks and toolsets include components and presets for making interactable objects, we found the the existing solutions lacked plenty of features we wanted, such as configuration options for various different types of grabs (such as objects instantly teleporting to your hand vs. smoothly translating to your hand, and all the different means of 'attaching' objects to the hand, whose differences matter quite a lot under the hood.), some types of grabs in particular, and compatibility with our 'handticipation' system (more on that next). We built our own highly configurable and flexible 'Interactables' that supported different kinds of grab, touch, drag and drop, pointing, and other interactions. These handled almost all of their own setup automatically, and was easily modifiable to fit the requirements of the various niche and specific scenarios we encountered in our VR projects."
        }, 
        {
            type: "img",
            value: "/assets/visual/vrck/handticipations.png"
        },
        {
            type: "inline_summary_title",
            value: "Handticipations"
        },
        {
            type: "project_summary_copy",
            value: "One of the biggest pain points for VR apps and their users then was intuiting which objects might be interactable, when they were interactable, and when itneractable objects were being \'hovered\', so to speak. We developed a system that provided a range of reusable options for clear visual prompts to attach to interactable objects, haptic rumbles for the different states, as well as a system of hand animations that could respond to these states, giving additional clarity to the user about the current states of interaction and potential interaction. There were many variations of these 'Handticipations'. (visual indications of a user's hand 'anticipating' interaction) Some were simple and less intrusive, like glowing outlines or shimmering surfaces on target objects - but several of the more complex ones made available interactions more obvious, like dotted or arrowed lines marching from the palm toward the target object, or ghostly hands demonstrating the intended action. Much of our target audience wasn't comprised of gamers or people familiar with VR, so these cues saw a lot of use and helped a ton." 
        },
        {
            type: "inline_summary_title",
            value: "Hand Animations"
        },
        {
            type: "project_summary_copy",
            value: "in addition to the dynamic posing mentioned above to indicate pending grabs, touches, and ui pointing, we also implemented that full range of 'touch presence' animations that oculus does natively for its Touch controllers. This means thumbs and fingers raising and curling to match if the user's fingers were resting on the actual button surface, as well as fingers curling when pressing triggers, thumbs tapping face buttons, and thumbs tilting along with thumbsticks to match the user's real hand. We also added a collection of common grab poses (e.g. ball, pole, phone, fist, paper, point) and a simple wizard for quickly producing new grab poses without needing to go through the animation process or create an temporary objects that one would need to remember to clean up after. Interactable objects had quick access to the full library of hand poses, and defaults could be applied on per-project, per-scene, and even per-hand levels."
        },
        {
            type: "img",
            value: "assets/visual/vrck/grips.png"
        },
        {
            type: "inline_summary_title",
            value: "Grips"
        },
        {
            type: "project_summary_copy",
            value: "A number of VR interactions that came up in our work that required one or multiple hands to attach to dynamic or stationary objects in the envirnment, like wheels, valves, leves, clipboards, and more. We Implemented a flexible grip system that allowed us to build things like this modularly with clean animation and reliable input handling, greatly simplifying the process of creating complex interactions."
        }, 
        {
            type: "inline_summary_title",
            value: "VR UI"
        },
        {
            type: "project_summary_copy",
            value: "At the time that we built this framework, the other VR UI solutions were buggy or incomplete, or imposed unwanted constraints on the sorts of UI you could build. We built a system for adding VR interactivity easily to any UI element, or even to any object at all. We circumvented unity's graphic raycaster system to avoid unreliable compatibility with VR and unity UI at the time, and to allow us potentially use any 3d objects or sprites as user interface pieces in addition to unity's proper 'UI' components. The accompanying UI pointer module on the player's hands allowed for many different kinds of interaction and visual feedback, custom pointer lines, configurable handedness, smoothing, custom filters, and more. Later, we even extended the UI system to permit interaction via poking and touching with the VR hand, and seamless handoff between the two according to hand proximity to interactive elements."
        },
        {
            type: "inline_summary_title",
            value: "Tablet Cross-Compatibility"
        },
        {
            type: "project_summary_copy",
            value: "not long after building this, we found ourselves adapting many of our projects for tablet devices, in order to make the experiences more widely available to users who did not have access to VR headsets. Rather than build parallel versions of these works that scrapped all of the VR components and wiring to rebuild everything for mobile, we extended the framework to automatically convert any VR interactions into mobile-compatible ones, with touch-based input and gesture recognition that mimicked the VR interactions as closely as possible. Features that were specific enough to require unique reworks between devices handled both variants as unobtrusively as possible, and in most cases, converting to mobile was as simple as changing a toggle to 'tablet mode'."
        },
        {
            type: "inline_summary_title",
            value: "An in-house framework that matched our needs and evolved to keep up with changing tech"
        },
        {
            type: "project_summary_copy",
            value: "These are just some of the many features we ended up building into our VR framework over the years. These tools got used for dozens of projects across many different devices and platforms, keeping up with the evolving landscape of VR and mobile technology. It was a joy to work on, and I can't overstate how much time was saved by using this over other options."
        },

    ],
    aiassistant: [
        {
            type: "head_title_description",
            value: "AI Assistant"
        },
        {
            type: "page_heading",
            value: "AI Assistant"
        },
        {
            type: "project_summary_copy",
            value: "NOTE: this page <i>used to</i> contain a whole lot of detail about my thoughts regarding the design and implementation of \"AI Assistants\", by which i refer to one of the most common requests we received from current and prospective clients over the last few years since advanced LLM technology became widely available. There are many different versions of this, but the archetypal example is a digital NPC who is an expert in some procedure or topic the user wants to learn about or practice (Training for things like surgeries and engineering procedures is an extremely common use case.) That expert guides a user through through a procedure step by step, providing feedback, hints, and explanations, and intelligently answering any kind of question the user can think to ask it through unrestricted verbal or via text input. At first glance this seems like something that LLMs are very well suited for, but as anyone who has tried to use a customer support chatbot knows, the results are unreliable to say the least. This is inconvenient enough in any case, but it has particularly serious consequences in many medical and engineering contexts, where a chatbot providing incorrect guidance can be catostrophic, and the potential for it to do so can (justifiably) be an impenetrable legal barrier preventing its use.\n\nSuffice it to say, I have a lot of thoughts about how to approach this problem safely and effectively from, with regards to user experience design, software implementation, and ethical considerations. I believe that while aspects of this problem are truly unavoidable, it is quite possible to build something that is both predictable and genuinely useful for many relevant use cases. I also have a lot of experience and ideas for how to integrate such an 'AI Assistant' into 3d scenes with significant physical and spatial aspects to the topic they're intended to assist with.\n\nHowever, I've chosen not to provide detail about the solutions I've implemented here, or what specific suggestions I might have to expand on those, out of consideration for obligations I have to my previous employer, for whom I worked on this topic."
        }
    ]
};
/* 
{
    type: "img",
    value: "aaaa"
} 
*/