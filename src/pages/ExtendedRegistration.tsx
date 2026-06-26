import { useReducedMotion, motion, AnimatePresence } from "framer-motion";
import { Compass, Loader2, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { FieldTooltip } from "@/components/ui/field-tooltip";
import { getRegistrationTooltip } from "@/hooks/useFieldTooltips";
import { useRegistrationWizard } from "@/hooks/useRegistrationWizard";
import { RegistrationEmailBanner } from "@/components/auth/RegistrationEmailBanner";
import { GoogleSignInButton } from "@/components/auth/GoogleSignInButton";
import { RegistrationAntigravityBackground } from "@/components/registration/RegistrationAntigravityBackground";
import { RegistrationGuideBubble } from "@/components/registration/RegistrationGuideBubble";
import { RegistrationWelcomeScreen } from "@/components/registration/RegistrationWelcomeScreen";
import { RegistrationBottomBar } from "@/components/registration/RegistrationBottomBar";
import { PlatformWaitingListPromo } from "@/components/registration/PlatformWaitingListPromo";
import {
  RegistrationStepRenderer,
  getRegistrationContentMaxWidth,
} from "@/components/registration/RegistrationStepRenderer";
import {
  CARD_TRANSITION,
  getCardVariants,
  getContentStagger,
  getFadeUp,
} from "@/components/registration/registrationMotion";

export type { ParentConsentData } from "@/components/registration/registrationTypes";

const ExtendedRegistration = () => {
  const reducedMotion = useReducedMotion();
  const wizard = useRegistrationWizard();

  const cardVariants = getCardVariants(!!reducedMotion);
  const contentStagger = getContentStagger(!!reducedMotion);
  const fadeUp = getFadeUp(!!reducedMotion);
  const contentMaxWidth = getRegistrationContentMaxWidth(wizard.stepConfig);

  const stepTooltip = wizard.stepConfig
    ? getRegistrationTooltip(wizard.fieldTooltips, wizard.stepConfig.key)
    : undefined;

  if (wizard.hydrating || wizard.completingRegistration) {
    return wizard.completingRegistration ? (
      <RegistrationWelcomeScreen />
    ) : (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted">
        <motion.div
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Loader2 className="h-8 w-8 text-primary" />
        </motion.div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative min-h-screen bg-gradient-to-br from-background to-muted scrollbar-hide",
        wizard.showFaithDropdown ? "overflow-y-auto overflow-x-hidden" : "overflow-hidden"
      )}
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      <RegistrationAntigravityBackground paletteIndex={wizard.currentStep - 1} />

      <header className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-4 py-4 md:px-6">
        <div className="flex items-center gap-2 text-foreground/80">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
            <Compass className="h-4 w-4 text-primary" />
          </div>
          <span className="font-display font-semibold text-sm hidden sm:inline">
            Life Coordination
          </span>
        </div>
        {wizard.currentStep === 1 && !wizard.loggedIn && (
          <button
            type="button"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
            onClick={() => wizard.navigate("/auth")}
          >
            Sign in
          </button>
        )}
      </header>

      <main
        className={cn(
          "relative z-10 flex min-h-screen flex-col",
          wizard.showFaithDropdown ? "justify-start pt-20" : "justify-center pt-20",
          "px-4 pb-36 md:px-6",
          contentMaxWidth,
          "mx-auto w-full"
        )}
      >
        {wizard.formError && (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>{wizard.formError}</AlertDescription>
          </Alert>
        )}

        {wizard.loggedIn && <RegistrationEmailBanner />}

        <div
          className={cn(
            "relative min-w-0",
            wizard.showFaithDropdown ? "min-h-0 pb-4" : "min-h-[280px]"
          )}
        >
          <AnimatePresence mode="wait" custom={wizard.direction}>
            <motion.div
              key={wizard.currentStep}
              custom={wizard.direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={CARD_TRANSITION}
              className="w-full"
            >
              <motion.div
                animate={{ opacity: wizard.loading ? 0.7 : 1 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div variants={contentStagger} initial="hidden" animate="show">
                  <motion.div variants={fadeUp} className="mb-5">
                    <RegistrationGuideBubble message={wizard.guideMessage} />
                  </motion.div>

                  {wizard.platformWaitingConfig && (
                    <motion.div variants={fadeUp} className="w-full">
                      <PlatformWaitingListPromo config={wizard.platformWaitingConfig} />
                    </motion.div>
                  )}

                  <motion.div variants={fadeUp} className="mb-6 md:mb-8 space-y-3">
                    {wizard.currentStep === 1 && !wizard.loggedIn && (
                      <div className="mb-2">
                        <GoogleSignInButton
                          disabled={wizard.loading}
                          onLoadingChange={wizard.setLoading}
                        />
                      </div>
                    )}
                    {wizard.isAccountStep && (
                      <Badge
                        variant="secondary"
                        className="mb-1 bg-primary/10 text-primary border-primary/20"
                      >
                        <Lock className="h-3 w-3 mr-1" />
                        Almost done — save your journey
                      </Badge>
                    )}
                    <h1 className="text-2xl md:text-4xl font-display font-semibold leading-tight tracking-tight text-foreground flex items-start gap-1">
                      <span>{wizard.stepConfig?.question}</span>
                      {stepTooltip && (
                        <FieldTooltip text={stepTooltip.text} faqLink={stepTooltip.faqLink} />
                      )}
                    </h1>
                    {wizard.stepConfig?.hint && (
                      <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-md">
                        {wizard.stepConfig.hint}
                      </p>
                    )}
                  </motion.div>

                  {wizard.stepConfig && (
                    <motion.div variants={fadeUp}>
                      <RegistrationStepRenderer
                        stepConfig={wizard.stepConfig}
                        answers={wizard.answers}
                        reducedMotion={reducedMotion}
                        economicClassProps={wizard.economicClassProps}
                        onSetAnswer={wizard.setAnswer}
                        onSetAnswers={wizard.setAnswers}
                        onContinue={wizard.handleContinue}
                        onCardSelect={wizard.handleCardSelect}
                        onSpiritualBackgroundSelect={wizard.handleSpiritualBackgroundSelect}
                        onIdDataChange={wizard.handleIdDataChange}
                        onParentConsentDataChange={wizard.handleParentConsentDataChange}
                      />
                    </motion.div>
                  )}

                  {wizard.stepConfig?.type === "card-picker" &&
                    wizard.stepConfig.autoAdvance !== false && (
                      <motion.p
                        variants={fadeUp}
                        className="mt-4 text-center text-xs text-muted-foreground"
                      >
                        Tap to select — we&apos;ll move you forward automatically
                      </motion.p>
                    )}
                  {wizard.stepConfig?.type === "card-picker" &&
                    wizard.stepConfig.autoAdvance === false && (
                      <motion.p
                        variants={fadeUp}
                        className="mt-4 text-center text-xs text-muted-foreground"
                      >
                        {wizard.showFaithDropdown
                          ? "Answer faith questions above, then tap Continue below"
                          : "Select an option, then tap Continue below"}
                      </motion.p>
                    )}
                </motion.div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <RegistrationBottomBar
        progressPercent={wizard.progressPercent}
        progressLabel={wizard.progressLabel}
        loading={wizard.loading}
        canContinue={wizard.isValid(wizard.stepConfig)}
        isLastStep={wizard.isLastStep}
        showBack={wizard.currentStep > 1}
        showSkip={Boolean(wizard.stepConfig?.skippable && !wizard.isLastStep)}
        onContinue={() => void wizard.handleContinue()}
        onBack={wizard.handleBack}
        onSkip={wizard.handleSkip}
      />
    </div>
  );
};

export default ExtendedRegistration;
