مشروع بورتفوليو الخريج — نسخة المصدر

يحتوي هذا الأرشيف على مصدر موقع البورتفوليو وملفاته، وإعدادات pnpm اللازمة، والحزمة المشتركة التي يعتمد عليها المشروع. لا يتضمن node_modules أو ملفات البناء؛ تُثبّت الحزم عند الإعداد.

التشغيل من جذر الأرشيف:
1) pnpm install
2) PORT=25225 BASE_PATH=/ pnpm --filter @workspace/graduate-portfolio run dev

الفحص:
pnpm --filter @workspace/graduate-portfolio run typecheck

البناء:
PORT=25225 BASE_PATH=/ pnpm --filter @workspace/graduate-portfolio run build
