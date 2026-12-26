/**
 * This file has been claimed for ownership from @oussemasahbeni/keycloakify-login-shadcn version 250004.0.24.
 * To relinquish ownership and restore this file to its original content, run the following command:
 * 
 * $ npx keycloakify own --path "login/components/Template/TemplateContent.tsx" --revert
 */

import { cn } from "@/components/lib/utils";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger
} from "@/components/ui/tooltip";
import { kcSanitize } from "@keycloakify/login-ui/kcSanitize";
import { useKcClsx } from "@keycloakify/login-ui/useKcClsx";
import { RotateCcw, User } from "lucide-react";
import { type ReactNode } from "react";
import { useI18n } from "../../i18n";
import { useKcContext } from "../../KcContext";
import type { TemplateProps } from "./Template";

type TemplateContentProps = TemplateProps & {
    logoWhiteUrl: string;
    logoDarkUrl: string;
    cardClassName?: string;
    brandingVisibilityClassName?: string;
};

export function TemplateContent(props: TemplateContentProps) {
    const {
        displayInfo = false,
        displayMessage = true,
        displayRequiredFields = false,
        headerNode,
        socialProvidersNode = null,
        infoNode = null,
        children,
        logoWhiteUrl,
        logoDarkUrl,
        cardClassName,
        brandingVisibilityClassName
    } = props;

    const { kcContext } = useKcContext();
    const { auth, url, message, isAppInitiatedAction, realm } = kcContext;
    const { msg, msgStr } = useI18n();
    const { kcClsx } = useKcClsx();

    const titleNode: ReactNode = !(
        auth !== undefined &&
        auth.showUsername &&
        !auth.showResetCredentials
    ) ? (
        <h1
            className={
                ["login.ftl", "register.ftl"].includes(kcContext.pageId)
                    ? "text-[clamp(1.375rem,2vw,1.625rem)] leading-tight font-semibold tracking-tight"
                    : "text-[clamp(2rem,3.35vw,3.2rem)] leading-[1.06] font-semibold tracking-[-0.057em]"
            }
        >
            {headerNode}
        </h1>
    ) : (
        <div id="kc-username" className="flex items-center justify-between gap-2">
            <div className="flex gap-4 items-center">
                <User className="text-muted-foreground size-6" />

                <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-normal text-muted-foreground">
                        {msgStr("attemptedUsernameLoggingInAs")}
                    </span>
                    <span className="font-semibold text-lg" id="kc-attempted-username">
                        {auth.attemptedUsername}
                    </span>
                </div>
            </div>

            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="outline" size="icon" asChild>
                            <a
                                id="reset-login"
                                href={url.loginRestartFlowUrl}
                                aria-label={msgStr("restartLoginTooltip")}
                            >
                                <RotateCcw className="size-4" />
                            </a>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>{msg("restartLoginTooltip")}</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        </div>
    );

    return (
        <Card className={cn("rounded-2xl border-0 shadow-none", cardClassName)}>
            <CardHeader>
                <div
                    className={cn(
                        "flex flex-col items-center justify-center gap-3",
                        brandingVisibilityClassName
                    )}
                >
                    {/* VISI: the logo block links back to the VISI site. */}
                    <a
                        href={kcContext.properties.VISI_HOME_URL || "https://visiutrgv.org/"}
                        className="flex items-center gap-3 mb-4 rounded-md outline-offset-4 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring"
                    >
                        <img src={logoWhiteUrl} alt="" className="size-14 dark:hidden" />
                        <img
                            src={logoDarkUrl}
                            alt=""
                            className="size-14 hidden dark:inline-block"
                        />
                        {/* VISI: the app name, not the realm name ("vaquero"). */}
                        <span className="text-xl font-semibold tracking-tight">
                            {kcContext.properties.SHADCN_THEME_APP_NAME ||
                                realm.displayName ||
                                realm.name}
                        </span>
                    </a>
                </div>

                <CardTitle>
                    {displayRequiredFields ? (
                        <div className="flex items-center justify-between gap-2">
                            <div>{titleNode}</div>
                            <div>
                                <span className="subtitle">
                                    <span className="text-red-500" aria-hidden="true">
                                        *
                                    </span>
                                    {msg("requiredFields")}
                                </span>
                            </div>
                        </div>
                    ) : (
                        titleNode
                    )}
                </CardTitle>
            </CardHeader>

            <CardContent>
                <div id="kc-content" className="flex flex-col gap-4">
                    {displayMessage &&
                        message !== undefined &&
                        (message.type !== "warning" || !isAppInitiatedAction) && (
                            <Alert variant={message.type}>
                                <AlertDescription>
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: kcSanitize(message.summary)
                                        }}
                                    />
                                </AlertDescription>
                            </Alert>
                        )}

                    {/* VISI: sign-up accepts only UTRGV addresses, so say it before the form. */}
                    {kcContext.pageId === "register.ftl" && (
                        <p className="text-sm text-muted-foreground">
                            Use your @utrgv.edu email. Other addresses can’t sign up here.
                            Don’t have one?{" "}
                            <a
                                href="https://access.visiutrgv.org/request"
                                className="text-foreground underline underline-offset-4 hover:text-primary"
                            >
                                Request a VISI account
                            </a>
                            .
                        </p>
                    )}
                    {socialProvidersNode}
                    {children}

                    {auth !== undefined && auth.showTryAnotherWayLink && (
                        <form
                            id="kc-select-try-another-way-form"
                            action={url.loginAction}
                            method="post"
                        >
                            <div className={kcClsx("kcFormGroupClass")}>
                                <input type="hidden" name="tryAnotherWay" value="on" />
                                <Button
                                    type="button"
                                    className="w-full"
                                    variant="outline"
                                    asChild
                                >
                                    <a
                                        href="#"
                                        id="try-another-way"
                                        onClick={event => {
                                            document.forms[
                                                "kc-select-try-another-way-form" as never
                                            ].submit();
                                            event.preventDefault();
                                            return false;
                                        }}
                                    >
                                        {msg("doTryAnotherWay")}
                                    </a>
                                </Button>
                            </div>
                        </form>
                    )}

                    {displayInfo && <div className="text-center text-sm">{infoNode}</div>}
                    {["login.ftl", "login-username.ftl", "login-password.ftl"].includes(kcContext.pageId) && (
                        <p className="text-center text-sm text-muted-foreground">
                            Outside UTRGV?{" "}
                            <a
                                href="https://access.visiutrgv.org/request"
                                className="text-foreground underline underline-offset-4 hover:text-primary"
                            >
                                Request a VISI account
                            </a>
                        </p>
                    )}

                    {/* VISI: whose page this is, since its address isn't visiutrgv.org. */}
                    {[
                        "login.ftl",
                        "login-username.ftl",
                        "login-password.ftl",
                        "login-reset-password.ftl",
                        "register.ftl"
                    ].includes(kcContext.pageId) && (
                        <p className="border-t pt-4 text-center text-xs text-muted-foreground">
                            This sign-in page belongs to the Vaquero Information Security
                            Initiative (VISI), a Texas nonprofit. It isn’t a UTRGV page.
                        </p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
