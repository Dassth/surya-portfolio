import 'package:flutter/material.dart';
import 'dart:js_interop';

@JS('window.parent.postMessage')
external void ready(JSString message, JSString origin);

void main() {
  runApp(
    MaterialApp(
      debugShowCheckedModeBanner: false,
      theme: ThemeData(fontFamily: 'Space'),
      home: const Work(),
    ),
  );
  WidgetsBinding.instance.addPostFrameCallback((_) {
    ready('work-ready'.toJS, Uri.base.origin.toJS);
  });
}

class Work extends StatefulWidget {
  const Work({super.key});
  @override
  State<Work> createState() => _WorkState();
}

class _WorkState extends State<Work> {
  int index = 0;
  static const entries = [
    [
      'Driver Monitoring System',
      'FINAL YEAR PROJECT  /  APR 2026',
      'How do you warn a sleepy driver without asking them to look at a screen? I used OpenCV and MediaPipe to detect signs of drowsiness, then added spoken alerts with pyttsx3.',
      'OpenCV   /   MediaPipe   /   NumPy   /   Matplotlib   /   pyttsx3',
    ],
    [
      'Robotics & Automation',
      'INTERNSHIP  /  MAY – JUN 2025',
      'At Kamaraja Software Solution, I worked on voice command processing and automation. I helped the team develop IoT robotics solutions and implement and test the software logic.',
      'Voice commands   /   IoT   /   Software testing',
    ],
  ];
  @override
  Widget build(BuildContext context) {
    final row = entries[index];
    final compact = MediaQuery.sizeOf(context).width < 620;
    return Scaffold(
      backgroundColor: const Color(0xfffaf8ef),
      body: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Row(
              children: [
                for (int i = 0; i < 2; i++)
                  Expanded(
                    child: Material(
                      color: i == index
                          ? Colors.black
                          : const Color(0xffe8e5db),
                      child: InkWell(
                        onTap: () => setState(() => index = i),
                        child: Semantics(
                          selected: index == i,
                          button: true,
                          child: Padding(
                            padding: const EdgeInsets.symmetric(vertical: 17),
                            child: Text(
                              i == 0 ? '01   Driver AI' : '02   Robotics',
                              textAlign: TextAlign.center,
                              style: TextStyle(
                                fontSize: compact ? 15 : 20,
                                color: i == index ? Colors.white : Colors.black,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
              ],
            ),
            Padding(
              padding: EdgeInsets.all(compact ? 18 : 32),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    row[1],
                    style: const TextStyle(fontSize: 13, letterSpacing: 1),
                  ),
                  const SizedBox(height: 10),
                  Text(
                    row[0],
                    style: TextStyle(
                      fontSize: compact ? 26 : 40,
                      height: 1.1,
                      letterSpacing: -1,
                    ),
                  ),
                  const SizedBox(height: 14),
                  Text(
                    row[2],
                    style: TextStyle(
                      fontFamily: 'sans-serif',
                      fontSize: compact ? 16 : 19,
                      height: 1.45,
                    ),
                  ),
                  const SizedBox(height: 18),
                  Text(
                    row[3],
                    style: const TextStyle(
                      fontSize: 15,
                      color: Color(0xffa32c00),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
