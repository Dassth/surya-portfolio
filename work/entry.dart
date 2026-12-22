import 'dart:ui_web' as web; import 'lib/main.dart' as app; Future<void> main() async {await web.bootstrapEngine(runApp:app.main,registerPlugins:(){});}
