package com.ybblh2.folddeskclock;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.ActivityInfo;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RadialGradient;
import android.graphics.RectF;
import android.graphics.Shader;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.BatteryManager;
import android.view.MotionEvent;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.Locale;
import java.util.Random;

public class MainActivity extends Activity {
    private DeskClockView deskClockView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN, WindowManager.LayoutParams.FLAG_FULLSCREEN);
        hideSystemUi();
        deskClockView = new DeskClockView(this);
        setContentView(deskClockView);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemUi();
    }

    private void hideSystemUi() {
        View decor = getWindow().getDecorView();
        if (android.os.Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController controller = decor.getWindowInsetsController();
            if (controller != null) {
                controller.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                controller.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            decor.setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
        }
    }

    static class DeskClockView extends View {
        private static final int BG = Color.rgb(5, 5, 5);
        private static final int INK = Color.rgb(247, 247, 242);
        private static final int MUTED = Color.argb(150, 247, 247, 242);
        private static final int GREEN = Color.rgb(200, 255, 120);
        private static final int GREEN_DARK = Color.rgb(78, 97, 56);
        private static final int RED = Color.rgb(255, 69, 58);
        private static final int ORANGE = Color.rgb(255, 159, 10);
        private static final long PARTICLE_DURATION_MS = 3000L;
        private static final int PARTICLE_COUNT = 520;
        private static final long BATTERY_ANIMATION_FRAME_MS = 33L;

        private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Path segmentPath = new Path();
        private final Path batteryClipPath = new Path();
        private final Activity activity;
        private final Handler handler = new Handler(Looper.getMainLooper());
        private final Random random = new Random();
        private final ArrayList<Particle> particles = new ArrayList<>();
        private boolean animatingParticles = false;
        private boolean brightnessGestureActive = false;
        private boolean brightnessGestureMoved = false;
        private float brightnessStartY = 0f;
        private float brightnessStartValue = 0.65f;
        private float batteryLevel = 1f;

        private final Runnable ticker = new Runnable() {
            @Override public void run() {
                updateBatteryLevel();
                tickFocus();
                invalidate();
                handler.postDelayed(this, 1000);
            }
        };
        private final Runnable batteryTicker = new Runnable() {
            @Override public void run() {
                invalidate();
                handler.postDelayed(this, BATTERY_ANIMATION_FRAME_MS);
            }
        };
        private final Runnable particleTicker = new Runnable() {
            @Override public void run() {
                if (!particles.isEmpty()) {
                    invalidate();
                    handler.postDelayed(this, 16);
                } else {
                    animatingParticles = false;
                }
            }
        };

        private int page = 0; // 0 digital, 1 calendar, 2 focus
        private boolean setupOpen = false;
        private int selectedMinutes = 25;
        private int focusTotalSeconds = 25 * 60;
        private int focusRemainingSeconds = 25 * 60;
        private boolean focusing = false;
        private boolean paused = false;
        private boolean completed = false;

        private final RectF btnClock = new RectF();
        private final RectF btnCalendar = new RectF();
        private final RectF btnFocus = new RectF();
        private final RectF setupPanel = new RectF();
        private final RectF[] durationBtns = new RectF[5];
        private final int[] durationVals = {5, 15, 25, 45, 60};
        private final RectF minusBtn = new RectF();
        private final RectF plusBtn = new RectF();
        private final RectF startBtn = new RectF();
        private final RectF cancelBtn = new RectF();
        private final RectF pauseBtn = new RectF();
        private final RectF endBtn = new RectF();

        DeskClockView(Context context) {
            super(context);
            activity = context instanceof Activity ? (Activity) context : null;
            setBackgroundColor(BG);
            setFocusable(true);
            for (int i = 0; i < durationBtns.length; i++) durationBtns[i] = new RectF();
            updateBatteryLevel();
            handler.post(ticker);
            handler.post(batteryTicker);
        }

        @Override protected void onDetachedFromWindow() {
            handler.removeCallbacks(ticker);
            handler.removeCallbacks(batteryTicker);
            handler.removeCallbacks(particleTicker);
            super.onDetachedFromWindow();
        }

        private void tickFocus() {
            if (focusing && !paused && !completed && focusRemainingSeconds > 0) {
                focusRemainingSeconds--;
                if (focusRemainingSeconds == 0) {
                    completed = true;
                    paused = true;
                }
            }
        }

        @Override protected void onDraw(Canvas c) {
            super.onDraw(c);
            drawDeviceGlass(c);
            if (page == 1) drawCalendarPage(c); else if (page == 2) drawFocusPage(c); else drawDigitalPage(c);
            drawBatteryBar(c);
            drawParticles(c);
            drawControls(c);
            if (setupOpen) drawSetup(c);
        }

        private void drawDeviceGlass(Canvas c) {
            float w = getWidth(), h = getHeight();
            p.setStyle(Paint.Style.FILL);
            p.setShader(new LinearGradient(0, 0, 0, h,
                    new int[]{Color.rgb(7, 9, 8), Color.rgb(6, 13, 8), Color.rgb(2, 3, 2)},
                    null, Shader.TileMode.CLAMP));
            c.drawRect(0, 0, w, h, p);
            p.setShader(new RadialGradient(w * 0.45f, h * 0.70f, w * 0.48f,
                    Color.argb(34, 108, 150, 73), Color.TRANSPARENT, Shader.TileMode.CLAMP));
            c.drawRect(0, 0, w, h, p);
            p.setShader(null);
        }

        private void updateBatteryLevel() {
            if (activity == null) return;
            Intent batteryStatus = activity.registerReceiver(null, new IntentFilter(Intent.ACTION_BATTERY_CHANGED));
            if (batteryStatus == null) return;
            int level = batteryStatus.getIntExtra(BatteryManager.EXTRA_LEVEL, -1);
            int scale = batteryStatus.getIntExtra(BatteryManager.EXTRA_SCALE, -1);
            if (level < 0 || scale <= 0) return;
            batteryLevel = Math.max(0f, Math.min(1f, level / (float) scale));
        }

        private void drawBatteryBar(Canvas c) {
            float w = getWidth(), h = getHeight();
            float barW = Math.max(5f, Math.min(8f, h * 0.014f));
            float rightInset = Math.max(7f, h * 0.018f);
            float top = h * 0.055f;
            float bottom = h * 0.945f;
            RectF rail = new RectF(w - rightInset - barW, top, w - rightInset, bottom);
            float radius = barW * 0.8f;

            p.setStyle(Paint.Style.FILL);
            p.setShader(null);
            p.setColor(Color.argb(18, 255, 255, 255));
            c.drawRoundRect(rail, radius, radius, p);

            float fillHeight = Math.max(barW, rail.height() * batteryLevel);
            RectF fill = new RectF(rail.left, rail.bottom - fillHeight, rail.right, rail.bottom);

            RectF softGlow = new RectF(fill);
            softGlow.inset(-barW * 1.15f, -barW * 1.15f);
            p.setColor(Color.argb(38, 64, 200, 255));
            c.drawRoundRect(softGlow, radius * 2.4f, radius * 2.4f, p);

            RectF outerGlow = new RectF(fill);
            outerGlow.inset(-barW * 2.4f, -barW * 2.4f);
            p.setColor(Color.argb(22, 255, 79, 216));
            c.drawRoundRect(outerGlow, radius * 3.2f, radius * 3.2f, p);

            batteryClipPath.reset();
            batteryClipPath.addRoundRect(fill, radius, radius, Path.Direction.CW);
            c.save();
            c.clipPath(batteryClipPath);
            int stripes = Math.max(18, Math.round(fill.height() / Math.max(4f, barW * 0.9f)));
            float phase = (System.currentTimeMillis() % 3200L) / 3200f;
            float stripeH = fill.height() / stripes;
            for (int i = 0; i < stripes; i++) {
                float stripeBottom = fill.bottom - i * stripeH;
                float stripeTop = fill.bottom - (i + 1f) * stripeH - 0.8f;
                float position = stripes <= 1 ? 0f : i / (float) (stripes - 1);
                float hue = (340f + position * 315f + phase * 360f) % 360f;
                int color = Color.HSVToColor(238, new float[]{hue, 0.92f, 1.0f});
                p.setStyle(Paint.Style.FILL);
                p.setColor(color);
                c.drawRect(fill.left, stripeTop, fill.right, stripeBottom + 0.8f, p);
            }
            c.restore();

            p.setColor(Color.argb(120, 255, 255, 255));
            RectF highlight = new RectF(fill.left + barW * 0.20f, fill.top, fill.left + barW * 0.42f, fill.bottom);
            c.drawRoundRect(highlight, radius, radius, p);

            p.setStyle(Paint.Style.STROKE);
            p.setStrokeWidth(Math.max(1f, barW * 0.16f));
            p.setColor(Color.argb(48, 255, 255, 255));
            c.drawRoundRect(rail, radius, radius, p);
            p.setStyle(Paint.Style.FILL);
        }

        private void drawDigitalPage(Canvas c) {
            float w = getWidth(), h = getHeight();
            LocalDate d = LocalDate.now();
            String time = LocalTime.now().format(DateTimeFormatter.ofPattern("HH:mm:ss"));

            drawSevenSegmentTime(c, time);
            layoutControls(w, h);

            float labelCenterY = btnClock.centerY();
            p.setTextAlign(Paint.Align.LEFT);
            p.setFakeBoldText(true);
            p.setColor(Color.argb(190, 247, 247, 242));
            p.setTextSize(h * 0.060f);
            p.setShadowLayer(h * 0.018f, 0, 0, Color.argb(80, 247, 247, 242));
            c.drawText("桌面时钟", w * 0.055f, textBaselineForCenter(labelCenterY), p);
            p.clearShadowLayer();

            p.setTextAlign(Paint.Align.RIGHT);
            p.setFakeBoldText(true);
            p.setColor(Color.argb(235, 255, 255, 255));
            p.setTextSize(h * 0.056f);
            p.setShadowLayer(h * 0.025f, 0, 0, Color.argb(110, 0, 0, 0));
            float dateRight = btnClock.left - h * 0.030f;
            c.drawText(weekdayCode(d) + " " + d.getMonthValue() + " / " + d.getDayOfMonth(),
                    dateRight, textBaselineForCenter(labelCenterY), p);
            p.clearShadowLayer();
            p.setFakeBoldText(false);
        }

        private void drawSevenSegmentTime(Canvas c, String time) {
            float w = getWidth(), h = getHeight();
            float left = w * 0.065f;
            float right = w * 0.955f;
            float bottom = h - w * 0.024f;
            float available = right - left;
            float gap = available * 0.010f;
            float digitW = (available - gap * 7f) / (6f + 2f * 0.30f);
            float colonW = digitW * 0.30f;
            float digitH = Math.min(h * 0.78f, digitW * 2.45f);
            float top = bottom - digitH;
            float x = left;

            for (int i = 0; i < time.length(); i++) {
                char ch = time.charAt(i);
                if (ch == ':') {
                    drawColon(c, x, top, colonW, digitH);
                    x += colonW + gap;
                } else {
                    drawDigit(c, ch - '0', x, top, digitW, digitH);
                    x += digitW + gap;
                }
            }
        }

        private void drawDigit(Canvas c, int digit, float x, float y, float w, float h) {
            boolean[] on = segmentsFor(digit);
            for (int i = 0; i < 7; i++) drawSegment(c, i, x, y, w, h, false);
            for (int i = 0; i < 7; i++) if (on[i]) drawSegment(c, i, x, y, w, h, true);
        }

        private boolean[] segmentsFor(int n) {
            switch (n) {
                case 0: return new boolean[]{true, true, true, true, true, true, false};
                case 1: return new boolean[]{false, true, true, false, false, false, false};
                case 2: return new boolean[]{true, true, false, true, true, false, true};
                case 3: return new boolean[]{true, true, true, true, false, false, true};
                case 4: return new boolean[]{false, true, true, false, false, true, true};
                case 5: return new boolean[]{true, false, true, true, false, true, true};
                case 6: return new boolean[]{true, false, true, true, true, true, true};
                case 7: return new boolean[]{true, true, true, false, false, false, false};
                case 8: return new boolean[]{true, true, true, true, true, true, true};
                case 9: return new boolean[]{true, true, true, true, false, true, true};
                default: return new boolean[7];
            }
        }

        private void drawSegment(Canvas c, int index, float x, float y, float w, float h, boolean on) {
            float t = w * 0.17f;
            float inset = t * 0.55f;
            RectF r;
            boolean horizontal = index == 0 || index == 3 || index == 6;
            if (index == 0) r = new RectF(x + inset, y, x + w - inset, y + t);
            else if (index == 3) r = new RectF(x + inset, y + h - t, x + w - inset, y + h);
            else if (index == 6) r = new RectF(x + inset, y + h * 0.5f - t * 0.5f, x + w - inset, y + h * 0.5f + t * 0.5f);
            else if (index == 1) r = new RectF(x + w - t, y + inset, x + w, y + h * 0.5f - inset * 0.25f);
            else if (index == 2) r = new RectF(x + w - t, y + h * 0.5f + inset * 0.25f, x + w, y + h - inset);
            else if (index == 4) r = new RectF(x, y + h * 0.5f + inset * 0.25f, x + t, y + h - inset);
            else r = new RectF(x, y + inset, x + t, y + h * 0.5f - inset * 0.25f);

            buildSegmentPath(segmentPath, r, horizontal);
            p.setStyle(Paint.Style.FILL);
            if (on) {
                p.setColor(GREEN);
                p.setShadowLayer(t * 0.72f, 0, 0, Color.argb(190, 180, 255, 92));
                c.drawPath(segmentPath, p);
                p.clearShadowLayer();
                p.setColor(Color.argb(115, 255, 255, 255));
                c.drawPath(segmentPath, p);
            } else {
                p.setColor(Color.argb(118, 34, 43, 37));
                c.drawPath(segmentPath, p);
                p.setColor(Color.argb(54, 160, 220, 105));
                p.setStyle(Paint.Style.STROKE);
                p.setStrokeWidth(Math.max(1f, t * 0.08f));
                c.drawPath(segmentPath, p);
                p.setStyle(Paint.Style.FILL);
            }
        }

        private void buildSegmentPath(Path path, RectF r, boolean horizontal) {
            path.reset();
            if (horizontal) {
                float cut = r.height() * 0.72f;
                path.moveTo(r.left + cut, r.top);
                path.lineTo(r.right - cut, r.top);
                path.lineTo(r.right, r.centerY());
                path.lineTo(r.right - cut, r.bottom);
                path.lineTo(r.left + cut, r.bottom);
                path.lineTo(r.left, r.centerY());
            } else {
                float cut = r.width() * 0.72f;
                path.moveTo(r.centerX(), r.top);
                path.lineTo(r.right, r.top + cut);
                path.lineTo(r.right, r.bottom - cut);
                path.lineTo(r.centerX(), r.bottom);
                path.lineTo(r.left, r.bottom - cut);
                path.lineTo(r.left, r.top + cut);
            }
            path.close();
        }

        private void drawColon(Canvas c, float x, float y, float w, float h) {
            float radius = Math.max(4f, w * 0.28f);
            p.setStyle(Paint.Style.FILL);
            p.setColor(GREEN);
            p.setShadowLayer(radius * 1.4f, 0, 0, Color.argb(195, 180, 255, 92));
            c.drawRoundRect(new RectF(x + w * 0.22f, y + h * 0.33f, x + w * 0.78f, y + h * 0.33f + radius * 2f), radius * 0.35f, radius * 0.35f, p);
            c.drawRoundRect(new RectF(x + w * 0.22f, y + h * 0.63f, x + w * 0.78f, y + h * 0.63f + radius * 2f), radius * 0.35f, radius * 0.35f, p);
            p.clearShadowLayer();
        }

        private void drawCalendarPage(Canvas c) {
            float w = getWidth(), h = getHeight();
            float cx = w * 0.28f, cy = h * 0.52f, r = Math.min(w, h) * 0.31f;
            drawAnalogClock(c, cx, cy, r);
            drawMonthCalendar(c, w * 0.57f, h * 0.17f, w * 0.34f, h * 0.68f);
        }

        private void drawAnalogClock(Canvas c, float cx, float cy, float r) {
            p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(r * 0.012f); p.setColor(Color.argb(210, 255, 255, 255));
            c.drawCircle(cx, cy, r, p);
            for (int i = 0; i < 60; i++) {
                double a = Math.toRadians(i * 6 - 90);
                float inner = r * (i % 5 == 0 ? 0.86f : 0.92f);
                p.setStrokeWidth(i % 5 == 0 ? r * 0.015f : r * 0.006f);
                c.drawLine(cx + (float)Math.cos(a) * inner, cy + (float)Math.sin(a) * inner,
                        cx + (float)Math.cos(a) * r, cy + (float)Math.sin(a) * r, p);
            }
            p.setStyle(Paint.Style.FILL); p.setTextAlign(Paint.Align.CENTER); p.setFakeBoldText(true); p.setColor(INK); p.setTextSize(r * 0.18f);
            String[] nums = {"12", "3", "6", "9"};
            float[][] pos = {{cx, cy-r*0.68f},{cx+r*0.68f,cy+r*0.06f},{cx,cy+r*0.78f},{cx-r*0.68f,cy+r*0.06f}};
            for (int i=0;i<4;i++) c.drawText(nums[i], pos[i][0], pos[i][1], p);
            p.setFakeBoldText(false);
            LocalTime t = LocalTime.now();
            float hour = (t.getHour()%12 + t.getMinute()/60f) * 30f;
            float min = (t.getMinute()+t.getSecond()/60f) * 6f;
            float sec = t.getSecond()*6f;
            drawHand(c, cx, cy, r*0.45f, hour, INK, r*0.035f);
            drawHand(c, cx, cy, r*0.68f, min, INK, r*0.025f);
            drawHand(c, cx, cy, r*0.78f, sec, ORANGE, r*0.009f);
            p.setStyle(Paint.Style.FILL); p.setColor(ORANGE); c.drawCircle(cx, cy, r*0.035f, p);
        }

        private void drawHand(Canvas c, float cx, float cy, float len, float deg, int color, float sw) {
            double a = Math.toRadians(deg - 90);
            p.setStyle(Paint.Style.STROKE); p.setStrokeCap(Paint.Cap.ROUND); p.setStrokeWidth(sw); p.setColor(color);
            c.drawLine(cx, cy, cx + (float)Math.cos(a)*len, cy + (float)Math.sin(a)*len, p);
            p.setStrokeCap(Paint.Cap.BUTT); p.setStyle(Paint.Style.FILL);
        }

        private void drawMonthCalendar(Canvas c, float x, float y, float w, float h) {
            LocalDate today = LocalDate.now();
            YearMonth ym = YearMonth.from(today);
            p.setTextAlign(Paint.Align.LEFT); p.setColor(RED); p.setFakeBoldText(true); p.setTextSize(h*0.12f);
            c.drawText(ym.getMonthValue()+"月", x, y, p);
            p.setFakeBoldText(false); p.setTextAlign(Paint.Align.CENTER);
            String[] weeks = {"日","一","二","三","四","五","六"};
            float cellW = w/7f, rowH = h/7.2f;
            p.setTextSize(h*0.052f); p.setColor(MUTED);
            for (int i=0;i<7;i++) c.drawText(weeks[i], x+cellW*(i+0.5f), y+rowH*0.95f, p);
            int firstDow = ym.atDay(1).getDayOfWeek().getValue() % 7;
            int days = ym.lengthOfMonth();
            p.setTextSize(h*0.06f);
            for (int day=1; day<=days; day++) {
                int idx = firstDow + day - 1;
                int col = idx % 7, row = idx / 7;
                float cx = x + cellW*(col+0.5f), cy = y + rowH*(row+1.75f);
                if (day == today.getDayOfMonth()) { p.setColor(RED); c.drawCircle(cx, cy-rowH*0.18f, Math.min(cellW,rowH)*0.31f, p); p.setColor(Color.WHITE); p.setFakeBoldText(true); }
                else { p.setColor(Color.argb(220,255,255,255)); p.setFakeBoldText(false); }
                c.drawText(String.valueOf(day), cx, cy, p);
            }
            p.setFakeBoldText(false);
        }

        private void drawFocusPage(Canvas c) {
            float w=getWidth(), h=getHeight();
            p.setTextAlign(Paint.Align.CENTER); p.setColor(MUTED); p.setTextSize(h*0.055f);
            String status = completed ? "专注完成" : paused ? "已暂停" : "专注中";
            c.drawText(status, w/2f, h*0.22f, p);
            p.setColor(GREEN); p.setFakeBoldText(true); p.setTextSize(h*0.55f);
            c.drawText(formatSeconds(focusRemainingSeconds), w/2f, h*0.63f, p);
            p.setFakeBoldText(false);
            float barW=w*0.62f, barH=h*0.025f, bx=(w-barW)/2f, by=h*0.72f;
            p.setColor(Color.argb(60,255,255,255)); c.drawRoundRect(new RectF(bx,by,bx+barW,by+barH), barH, barH, p);
            float frac = focusTotalSeconds <= 0 ? 0 : (float)focusRemainingSeconds / focusTotalSeconds;
            p.setColor(GREEN); c.drawRoundRect(new RectF(bx,by,bx+barW*frac,by+barH), barH, barH, p);
            pauseBtn.set(w*0.38f,h*0.80f,w*0.49f,h*0.91f); endBtn.set(w*0.51f,h*0.80f,w*0.62f,h*0.91f);
            drawPill(c,pauseBtn, paused ? "继续" : "暂停", false); drawPill(c,endBtn,"结束", false);
        }

        private void drawControls(Canvas c) {
            float w=getWidth(), h=getHeight();
            layoutControls(w, h);
            float gap = h * 0.014f;
            float top = btnClock.top;
            float bh = btnClock.height();
            RectF base = new RectF(btnClock.left - gap, top - gap * 0.55f, btnFocus.right + gap, top + bh + gap * 0.55f);
            p.setStyle(Paint.Style.FILL);
            p.setColor(Color.argb(125, 34, 38, 40));
            c.drawRoundRect(base, base.height()/2f, base.height()/2f, p);
            p.setColor(Color.argb(65, 255, 255, 255));
            p.setStyle(Paint.Style.STROKE);
            p.setStrokeWidth(Math.max(1f, h * 0.003f));
            c.drawRoundRect(base, base.height()/2f, base.height()/2f, p);
            p.setStyle(Paint.Style.FILL);
            drawPill(c, btnClock, "时", page==0); drawPill(c, btnCalendar, "月", page==1); drawPill(c, btnFocus, "专注", page==2 || setupOpen);
        }

        private void layoutControls(float w, float h) {
            float bh = h * 0.095f;
            float bw = h * 0.105f;
            float focusW = h * 0.14f;
            float gap = h * 0.014f;
            float right=w-h*0.055f, top=h*0.055f;
            btnFocus.set(right-focusW, top, right, top+bh);
            btnCalendar.set(btnFocus.left-gap-bw, top, btnFocus.left-gap, top+bh);
            btnClock.set(btnCalendar.left-gap-bw, top, btnCalendar.left-gap, top+bh);
        }

        private float textBaselineForCenter(float centerY) {
            Paint.FontMetrics fm = p.getFontMetrics();
            return centerY - (fm.ascent + fm.descent) / 2f;
        }

        private void drawSetup(Canvas c) {
            float w=getWidth(), h=getHeight();
            p.setColor(Color.argb(185,0,0,0)); c.drawRect(0,0,w,h,p);
            setupPanel.set(w*0.27f,h*0.12f,w*0.73f,h*0.88f);
            p.setColor(Color.rgb(26,26,26)); c.drawRoundRect(setupPanel, 32,32,p);
            p.setTextAlign(Paint.Align.CENTER); p.setColor(INK); p.setFakeBoldText(true); p.setTextSize(h*0.075f);
            c.drawText("专注倒计时", w/2f, h*0.25f, p);
            p.setColor(GREEN); p.setTextSize(h*0.18f); c.drawText(selectedMinutes + ":00", w/2f, h*0.43f, p);
            p.setFakeBoldText(false);
            float y=h*0.51f, bw=w*0.065f, bh=h*0.085f, startX=w/2f - (bw*5+h*0.015f*4)/2f;
            for(int i=0;i<5;i++){ durationBtns[i].set(startX+i*(bw+h*0.015f), y, startX+i*(bw+h*0.015f)+bw, y+bh); drawPill(c,durationBtns[i],String.valueOf(durationVals[i]), selectedMinutes==durationVals[i]); }
            minusBtn.set(w*0.39f,h*0.63f,w*0.47f,h*0.72f); plusBtn.set(w*0.53f,h*0.63f,w*0.61f,h*0.72f);
            drawPill(c, minusBtn, "-5", false); drawPill(c, plusBtn, "+5", false);
            startBtn.set(w*0.38f,h*0.76f,w*0.50f,h*0.86f); cancelBtn.set(w*0.52f,h*0.76f,w*0.62f,h*0.86f);
            drawPill(c,startBtn,"开始专注",true); drawPill(c,cancelBtn,"取消",false);
        }

        private void drawPill(Canvas c, RectF r, String text, boolean active) {
            p.setStyle(Paint.Style.FILL); p.setColor(active ? Color.argb(92,184,233,134) : Color.argb(42,255,255,255)); c.drawRoundRect(r, r.height()/2f, r.height()/2f, p);
            p.setColor(active ? GREEN : INK); p.setTextAlign(Paint.Align.CENTER); p.setFakeBoldText(true); p.setTextSize(Math.min(r.height()*0.42f, r.width()*0.28f));
            Paint.FontMetrics fm=p.getFontMetrics(); c.drawText(text, r.centerX(), r.centerY()-(fm.ascent+fm.descent)/2f, p); p.setFakeBoldText(false);
        }

        private void spawnParticles(float x, float y) {
            float maxDistance = (float)Math.hypot(getWidth(), getHeight());
            long startedAt = System.currentTimeMillis();
            int count = getWidth() < 760 ? 360 : PARTICLE_COUNT;
            for (int i = 0; i < count; i++) {
                Particle particle = new Particle();
                particle.startedAt = startedAt;
                particle.originX = x + (random.nextFloat() - 0.5f) * 12f;
                particle.originY = y + (random.nextFloat() - 0.5f) * 12f;
                particle.angle = random.nextFloat() * (float)Math.PI * 2f;
                particle.distance = maxDistance * (0.38f + random.nextFloat() * 0.95f);
                particle.drift = (random.nextFloat() - 0.5f) * 38f;
                particle.delay = random.nextFloat() * 0.22f;
                particle.size = 0.6f + random.nextFloat() * 2.1f;
                particle.twinkle = 0.62f + random.nextFloat() * 0.38f;
                int[] hue = {88, 158, 190, 224, 270, 318, 28, 48};
                particle.hue = hue[random.nextInt(hue.length)] + (random.nextFloat() - 0.5f) * 12f;
                particle.saturation = random.nextFloat() < 0.08f ? 18f : 90f;
                particle.lightness = random.nextFloat() < 0.08f ? 94f : 74f + (random.nextFloat() - 0.5f) * 8f;
                particles.add(particle);
            }
            if (!animatingParticles) {
                animatingParticles = true;
                handler.post(particleTicker);
            }
            invalidate();
        }

        private void drawParticles(Canvas c) {
            if (particles.isEmpty()) return;
            long now = System.currentTimeMillis();
            p.setStyle(Paint.Style.FILL);
            Iterator<Particle> iterator = particles.iterator();
            while (iterator.hasNext()) {
                Particle particle = iterator.next();
                float raw = (now - particle.startedAt) / (float)PARTICLE_DURATION_MS;
                float progress = Math.min(1f, Math.max(0f, (raw - particle.delay) / (1f - particle.delay)));
                if (progress >= 1f) {
                    iterator.remove();
                    continue;
                }
                if (progress <= 0f) continue;
                float rush = progress * progress * (3f - 2f * progress);
                float angle = particle.angle + particle.drift * (1f - rush) * 0.002f;
                float x = particle.originX + (float)Math.cos(angle) * particle.distance * rush;
                float y = particle.originY + (float)Math.sin(angle) * particle.distance * rush;
                float alpha = (float)Math.sin(progress * Math.PI) * particle.twinkle;
                float radius = Math.max(1f, particle.size * (0.35f + rush * 3.8f));
                p.setColor(Color.HSVToColor((int)(alpha * 220f), new float[]{particle.hue, particle.saturation / 100f, particle.lightness / 100f}));
                p.setShadowLayer(radius * 2f, 0, 0, p.getColor());
                c.drawCircle(x, y, radius, p);
                p.clearShadowLayer();
            }
        }

        @Override public boolean onTouchEvent(MotionEvent e) {
            int action = e.getActionMasked();
            if (action == MotionEvent.ACTION_DOWN) {
                brightnessGestureActive = e.getX() <= getWidth() * 0.20f;
                brightnessGestureMoved = false;
                brightnessStartY = e.getY();
                brightnessStartValue = currentWindowBrightness();
                if (!brightnessGestureActive) spawnParticles(e.getX(), e.getY());
                return true;
            }
            if (action == MotionEvent.ACTION_MOVE && brightnessGestureActive) {
                float delta = (brightnessStartY - e.getY()) / Math.max(1f, getHeight() * 0.72f);
                if (Math.abs(e.getY() - brightnessStartY) > getHeight() * 0.025f) brightnessGestureMoved = true;
                setWindowBrightness(brightnessStartValue + delta);
                return true;
            }
            if (action != MotionEvent.ACTION_UP) return true;
            if (brightnessGestureActive) {
                boolean consumed = brightnessGestureMoved;
                brightnessGestureActive = false;
                if (consumed) return true;
            }
            float x=e.getX(), y=e.getY();
            if (setupOpen) {
                for(int i=0;i<durationBtns.length;i++) if(durationBtns[i].contains(x,y)){ selectedMinutes=durationVals[i]; invalidate(); return true; }
                if(minusBtn.contains(x,y)){ selectedMinutes=Math.max(5, selectedMinutes-5); invalidate(); return true; }
                if(plusBtn.contains(x,y)){ selectedMinutes=Math.min(180, selectedMinutes+5); invalidate(); return true; }
                if(startBtn.contains(x,y)){ startFocus(); return true; }
                if(cancelBtn.contains(x,y)){ setupOpen=false; invalidate(); return true; }
                return true;
            }
            if (btnClock.contains(x,y)) { page=0; invalidate(); return true; }
            if (btnCalendar.contains(x,y)) { page=1; invalidate(); return true; }
            if (btnFocus.contains(x,y)) { setupOpen=true; invalidate(); return true; }
            if (page==2) {
                if (pauseBtn.contains(x,y)) { if(completed) startFocus(); else paused=!paused; invalidate(); return true; }
                if (endBtn.contains(x,y)) { focusing=false; completed=false; paused=false; page=0; invalidate(); return true; }
            }
            return true;
        }

        private float currentWindowBrightness() {
            if (activity == null) return 0.65f;
            float value = activity.getWindow().getAttributes().screenBrightness;
            if (value < 0f) return 0.65f;
            return Math.max(0.02f, Math.min(1f, value));
        }

        private void setWindowBrightness(float value) {
            if (activity == null) return;
            WindowManager.LayoutParams attrs = activity.getWindow().getAttributes();
            attrs.screenBrightness = Math.max(0.02f, Math.min(1f, value));
            activity.getWindow().setAttributes(attrs);
        }

        private void startFocus(){ focusTotalSeconds=selectedMinutes*60; focusRemainingSeconds=focusTotalSeconds; focusing=true; paused=false; completed=false; setupOpen=false; page=2; invalidate(); }
        private String formatSeconds(int s){ return String.format(Locale.CHINA, "%02d:%02d", s/60, s%60); }
        private String weekdayCode(LocalDate d){ String[] w={"MON","TUE","WED","THU","FRI","SAT","SUN"}; return w[d.getDayOfWeek().getValue()-1]; }

        static class Particle {
            long startedAt;
            float originX, originY, angle, distance, drift, delay, size, hue, saturation, lightness, twinkle;
        }
    }
}
